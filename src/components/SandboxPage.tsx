import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Play, Save, FolderOpen, Terminal, Cpu, Info, RefreshCw } from 'lucide-react';

interface SandboxPageProps {
  onBack: () => void;
}

export default function SandboxPage({ onBack }: SandboxPageProps) {
  const [code, setCode] = useState<string>(
    `# Bem-vindo ao Sandbox Livre de Python!\n# Aqui você pode testar qualquer script real, usar laços, funções e importar módulos.\n\nimport math\n\nnome = "Guido van Rossum"\nprint(f"Olá, {nome}!")\n\n# Testando laços de repetição reais\nprint("Números ao quadrado:")\nfor i in range(1, 6):\n    print(f"  {i} ao quadrado é {i**2}")\n\n# Testando biblioteca matemática nativa\nraio = 5\narea = math.pi * (raio ** 2)\nprint(f"Área de um círculo com raio {raio}: {area:.2f}")\n`
  );
  const [consoleLogs, setConsoleLogs] = useState<string>('>>> Escreva seu código e clique em RODAR SCRIPT para iniciar a execução.');
  const [consoleStatus, setConsoleStatus] = useState<'idle' | 'running' | 'success' | 'fail'>('idle');
  const [running, setRunning] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pyodide WebAssembly state
  const [pyodide, setPyodide] = useState<any>(null);
  const [pyodideLoading, setPyodideLoading] = useState<boolean>(true);
  const [pyodideError, setPyodideError] = useState<string | null>(null);

  // Carregar o Pyodide do CDN jsdelivr de forma dinâmica
  useEffect(() => {
    let isMounted = true;
    const loadPyodideInstance = async () => {
      try {
        if ((window as any).pyodideInstance) {
          if (isMounted) {
            setPyodide((window as any).pyodideInstance);
            setPyodideLoading(false);
          }
          return;
        }

        // Se o script do CDN ainda não existe na página, injetar
        if (!document.getElementById('pyodide-script')) {
          const script = document.createElement('script');
          script.id = 'pyodide-script';
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js';
          script.async = true;
          document.body.appendChild(script);

          await new Promise<void>((resolve, reject) => {
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Falha ao carregar o CDN do Pyodide.'));
          });
        } else {
          // Script já existe, aguardar até que a função global loadPyodide esteja disponível
          let attempts = 0;
          while (!(window as any).loadPyodide && attempts < 100) {
            await new Promise((resolve) => setTimeout(resolve, 50));
            attempts++;
          }
        }

        if (!(window as any).loadPyodide) {
          throw new Error('Função de carregamento global não disponível.');
        }

        // Inicializar a instância do Pyodide
        const instance = await (window as any).loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
        });

        // Salvar globalmente para reuso e evitar re-inicializações pesadas ao alternar telas
        (window as any).pyodideInstance = instance;

        if (isMounted) {
          setPyodide(instance);
          setPyodideLoading(false);
        }
      } catch (err: any) {
        console.error('Erro ao inicializar Pyodide:', err);
        if (isMounted) {
          setPyodideError('Não foi possível carregar o motor WebAssembly. Usando simulador local básico.');
          setPyodideLoading(false);
        }
      }
    };

    loadPyodideInstance();
    return () => {
      isMounted = false;
    };
  }, []);

  const lines = code.split('\n');
  const lineCount = Math.max(lines.length, 1);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
    }
  };

  // Interpretador simulado legado como fallback caso o Pyodide falhe em carregar (offline, proxy, etc)
  const runPythonSimulation = (rawCode: string): string => {
    const lines = rawCode.split('\n');
    const outputs: string[] = [];
    const scope: Record<string, any> = {};

    const evaluateExpression = (expr: string, localScope: Record<string, any>): any => {
      const trimmed = expr.trim();
      if (!trimmed) return '';
      if (!isNaN(Number(trimmed))) {
        return Number(trimmed);
      }
      if (localScope[trimmed] !== undefined) {
        return localScope[trimmed];
      }

      let jsExpr = trimmed;
      const sortedKeys = Object.keys(localScope).sort((a, b) => b.length - a.length);
      sortedKeys.forEach((key) => {
        const regex = new RegExp(`\\b${key}\\b`, 'g');
        const val = localScope[key];
        if (typeof val === 'string') {
          jsExpr = jsExpr.replace(regex, JSON.stringify(val));
        } else {
          jsExpr = jsExpr.replace(regex, String(val));
        }
      });

      jsExpr = jsExpr.replace(/\bTrue\b/g, 'true');
      jsExpr = jsExpr.replace(/\bFalse\b/g, 'false');

      try {
        const result = new Function(`return (${jsExpr})`)();
        return result !== undefined ? result : '';
      } catch (e) {
        return trimmed;
      }
    };

    const hasMultipleArgs = (argContent: string): boolean => {
      let inDouble = false;
      let inSingle = false;
      for (let j = 0; j < argContent.length; j++) {
        const char = argContent[j];
        if (char === '"' && !inSingle) inDouble = !inDouble;
        if (char === "'" && !inDouble) inSingle = !inSingle;
        if (char === ',' && !inDouble && !inSingle) return true;
      }
      return false;
    };

    const parseArgs = (argContent: string): string[] => {
      const args: string[] = [];
      let current = '';
      let inDouble = false;
      let inSingle = false;
      for (let j = 0; j < argContent.length; j++) {
        const char = argContent[j];
        if (char === '"' && !inSingle) inDouble = !inDouble;
        if (char === "'" && !inDouble) inSingle = !inSingle;
        if (char === ',' && !inDouble && !inSingle) {
          args.push(current);
          current = '';
        } else {
          current += char;
        }
      }
      if (current) args.push(current);
      return args;
    };

    for (let i = 0; i < lines.length; i++) {
      const originalLine = lines[i];
      let line = originalLine.trim();

      if (!line || line.startsWith('#')) {
        continue;
      }

      let cleanLine = '';
      let inDoubleQuote = false;
      let inSingleQuote = false;
      for (let charIndex = 0; charIndex < line.length; charIndex++) {
        const char = line[charIndex];
        if (char === '"' && !inSingleQuote) inDoubleQuote = !inDoubleQuote;
        if (char === "'" && !inDoubleQuote) inSingleQuote = !inSingleQuote;
        if (char === '#' && !inDoubleQuote && !inSingleQuote) {
          break;
        }
        cleanLine += char;
      }
      line = cleanLine.trim();
      if (!line) continue;

      try {
        const printMatch = line.match(/^print\s*\((.*)\)$/);
        if (printMatch) {
          const argContent = printMatch[1].trim();

          if (argContent.startsWith('f"') || argContent.startsWith("f'")) {
            const quoteChar = argContent[1];
            let strBody = '';
            if (argContent.endsWith(quoteChar)) {
              strBody = argContent.slice(2, -1);
            } else {
              strBody = argContent.slice(2);
            }

            const parsedStr = strBody.replace(/\{([^}]+)\}/g, (match, expr) => {
              const trimmedExpr = expr.trim();
              return evaluateExpression(trimmedExpr, scope);
            });
            outputs.push(parsedStr);
          }
          else if ((argContent.startsWith('"') && argContent.endsWith('"')) || (argContent.startsWith("'") && argContent.endsWith("'"))) {
            outputs.push(argContent.slice(1, -1));
          }
          else if (hasMultipleArgs(argContent)) {
            const args = parseArgs(argContent);
            const printedVals = args.map(arg => {
              const trimmedArg = arg.trim();
              if ((trimmedArg.startsWith('"') && trimmedArg.endsWith('"')) || (trimmedArg.startsWith("'") && trimmedArg.endsWith("'"))) {
                return trimmedArg.slice(1, -1);
              }
              return String(evaluateExpression(trimmedArg, scope));
            });
            outputs.push(printedVals.join(' '));
          }
          else {
            const val = evaluateExpression(argContent, scope);
            outputs.push(String(val));
          }
          continue;
        }

        const assignMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.*)$/);
        if (assignMatch) {
          const varName = assignMatch[1];
          const rawExpr = assignMatch[2].trim();

          if ((rawExpr.startsWith('"') && rawExpr.endsWith('"')) || (rawExpr.startsWith("'") && rawExpr.endsWith("'"))) {
            scope[varName] = rawExpr.slice(1, -1);
          } else {
            scope[varName] = evaluateExpression(rawExpr, scope);
          }
          continue;
        }

        if (line.startsWith('if ') || line.startsWith('for ') || line.startsWith('while ') || line.startsWith('def ')) {
          outputs.push(`[Análise Estática] Estrutura '${line.split(/[\s(:]/)[0]}' detectada!`);
          outputs.push(`(O interpretador simplificado foca em prints, variáveis e f-strings)`);
        }

      } catch (err: any) {
        return `SyntaxError: Erro de sintaxe na linha ${i + 1}: ${err.message}`;
      }
    }

    if (outputs.length === 0) {
      return ">>> Código executado com sucesso (sem saídas impressas).";
    }

    return outputs.join('\n');
  };

  const handleRun = async () => {
    setRunning(true);
    setConsoleStatus('running');

    // Executando via Pyodide WebAssembly real
    if (pyodide) {
      setConsoleLogs('>>> python script.py\n[Pyodide Engine] Executando script nativo em ambiente Python real...\n\n');
      
      // Delay de UI sutil
      await new Promise((resolve) => setTimeout(resolve, 300));

      let stdoutBuffer = '';
      
      try {
        // Redirecionar stdout e stderr de forma dinâmica
        pyodide.setStdout({
          batched: (text: string) => {
            stdoutBuffer += text + '\n';
          }
        });
        pyodide.setStderr({
          batched: (text: string) => {
            stdoutBuffer += text + '\n';
          }
        });

        // Rodar o código Python de forma nativa e assíncrona
        await pyodide.runPythonAsync(code);

        setConsoleStatus('success');
        const output = stdoutBuffer.trim();
        setConsoleLogs(`>>> python script.py\n${output || '>>> Código executado com sucesso (sem saídas impressas).'}\n\n--------------------------------------------------\nSTATUS: PROCESSO CONCLUÍDO (RC=0)`);
      } catch (e: any) {
        setConsoleStatus('fail');
        setConsoleLogs(`>>> python script.py\n\n${e.message}\n\n--------------------------------------------------\nSTATUS: PROCESSO FINALIZADO COM ERRO (RC=1)`);
      } finally {
        setRunning(false);
      }
    } 
    // Fallback de contingência caso o motor offline/simulador precise rodar
    else {
      setConsoleLogs('>>> python script.py\n[Fallback] Executando script via simulador simplificado...\n\n');
      await new Promise((resolve) => setTimeout(resolve, 600));

      try {
        const output = runPythonSimulation(code);
        setConsoleStatus('success');
        setConsoleLogs(`>>> python script.py\n${output}\n\n--------------------------------------------------\nSTATUS: PROCESSO CONCLUÍDO (RC=0)`);
      } catch (e: any) {
        setConsoleStatus('fail');
        setConsoleLogs(`>>> python script.py\nErro de Execução:\n${e.message}`);
      } finally {
        setRunning(false);
      }
    }
  };

  const handleSaveFile = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'script_sandbox.py';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      setCode(text);
      setConsoleLogs('>>> Arquivo .py carregado com sucesso no Sandbox!');
      setConsoleStatus('idle');
    } catch (err) {
      alert('Não foi possível ler o arquivo .py.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div id="sandbox-container" className="min-h-screen bg-[#070913] text-[#e2e8f0] font-sans flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        accept=".py"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Navigation Header */}
      <nav className="border-b border-[#1e2943] bg-[#0b0f19] px-6 py-4 flex items-center justify-between">
        <button
          id="btn-sandbox-voltar"
          onClick={onBack}
          className="bg-[#0f172a] hover:bg-[#1e293b] text-[#94a3b8] hover:text-white border border-[#334155]/60 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft size={14} />
          VOLTAR
        </button>

        <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-yellow-400 font-bold shrink-0">
          <span>🖥️ SANDBOX LIVRE DE PYTHON</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-sandbox-carregar"
            onClick={handleImportClick}
            className="bg-[#0f172a] hover:bg-[#1e293b] text-blue-400 border border-blue-500/10 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
            title="Importar arquivo .py local"
          >
            <FolderOpen size={14} />
            CARREGAR .PY
          </button>
          <button
            id="btn-sandbox-salvar"
            onClick={handleSaveFile}
            className="bg-[#0f172a] hover:bg-[#1e293b] text-green-400 border border-green-500/10 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
            title="Exportar arquivo .py atual"
          >
            <Save size={14} />
            SALVAR .PY
          </button>
        </div>
      </nav>

      {/* Workarea split */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 overflow-hidden h-[calc(100vh-57px)]">
        
        {/* Left instructions/info pane */}
        <div className="lg:col-span-4 border-r border-[#1e2943] bg-[#0b0f19]/40 p-6 overflow-y-auto flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs text-yellow-400 font-mono bg-yellow-400/5 border border-yellow-500/10 px-2 py-1 rounded">
              <Info size={14} />
              ÁREA DE TESTES INDEPENDENTE
            </div>
            
            <h3 className="text-lg font-bold text-white">Laboratório Livre de Python</h3>
            <p className="text-sm text-[#94a3b8] leading-relaxed">
              Diferente dos desafios guiados, aqui você tem controle total. Escreva loops complexos, estruturas condicionais completas, manipulação de arquivos lógicos e estruturas de dados aninhadas!
            </p>

            {/* Engine Status Callout */}
            <div className="bg-[#0b0f19] border border-[#1e2943] rounded-xl p-4 space-y-2">
              <h4 className="text-xs font-mono text-white font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Cpu size={14} className="text-blue-400" />
                Status do Interpretador:
              </h4>
              {pyodideLoading ? (
                <div className="flex items-center gap-2 text-xs text-yellow-400 font-mono">
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Carregando Python 3 (WebAssembly)...</span>
                </div>
              ) : pyodideError ? (
                <div className="text-xs text-red-400 font-mono">
                  <span>⚠️ {pyodideError}</span>
                </div>
              ) : (
                <div className="text-xs text-green-400 font-mono flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span>⚡ Motor Python Ativo (v3.12 real no navegador)</span>
                </div>
              )}
              <p className="text-[11px] text-[#64748b] leading-tight">
                Graças à tecnologia WebAssembly, o código roda de verdade e de forma segura no seu computador, suportando loops infinitos com segurança, imports matemáticos e tipagem estrita!
              </p>
            </div>

            <div className="bg-[#070913] border border-[#1e2943] rounded-xl p-4 space-y-3">
              <h4 className="text-xs font-mono text-white font-bold uppercase tracking-wider">
                Exemplos para Experimentar:
              </h4>
              <ul className="text-xs text-[#64748b] space-y-2 font-mono">
                <li><strong className="text-white">Loops:</strong> <code>for i in range(10):</code></li>
                <li><strong className="text-white">Funções:</strong> <code>def minha_func():</code></li>
                <li><strong className="text-white">Matemática:</strong> <code>import math; math.sqrt(25)</code></li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#1e2943]/40 text-xs text-[#475569] font-mono flex justify-between items-center">
            <span>REAL_PYTHON_WASM // v3.12</span>
            <span>PORT_3000</span>
          </div>
        </div>

        {/* Right workspace: Editor + Terminal */}
        <div className="lg:col-span-8 flex flex-col h-full bg-[#070913]">
          
          {/* Editor textarea container */}
          <div className="flex-grow flex flex-col min-h-0 relative">
            <div className="bg-[#0b0f19]/60 border-b border-[#1e2943]/60 px-4 py-2 flex items-center justify-between text-[#64748b] text-xs font-mono">
              <span className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${pyodideLoading ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`} />
                <span>workspace_sandbox.py</span>
              </span>
              <span>Linguagem: Python 3 (WebAssembly)</span>
            </div>

            <div className="flex-grow flex font-mono text-sm relative overflow-auto min-h-0">
              <div className="w-12 bg-[#070913] border-r border-[#1e2943]/40 py-4 text-right pr-3 select-none text-[#334155] text-xs font-mono leading-6">
                {Array.from({ length: lineCount }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              <textarea
                ref={textareaRef}
                id="sandbox-editor-area"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoFocus
                className="flex-grow bg-transparent text-yellow-400/90 font-mono text-sm leading-6 p-4 focus:outline-none resize-none overflow-y-auto whitespace-pre h-full"
                placeholder="# Escreva seu script Python aqui e clique em Executar..."
              />
            </div>

            {/* Run Button float */}
            <div className="absolute right-6 bottom-4 z-10">
              <button
                id="btn-sandbox-executar"
                onClick={handleRun}
                disabled={running || pyodideLoading}
                className="bg-yellow-400 hover:bg-yellow-300 disabled:bg-[#1e293b] text-[#070913] disabled:text-[#64748b] font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-yellow-400/20 transition duration-150 flex items-center gap-2 font-mono text-xs cursor-pointer"
              >
                <Play size={14} className={running ? 'animate-spin' : 'fill-current'} />
                {running ? 'EXECUTANDO...' : pyodideLoading ? 'CARREGANDO ENGINE...' : 'RODAR SCRIPT'}
              </button>
            </div>
          </div>

          {/* Terminal output */}
          <div className="h-48 border-t border-[#1e2943] bg-[#070913] flex flex-col shrink-0 min-h-[160px]">
            <div className="bg-[#0b0f19] border-b border-[#1e2943]/40 px-4 py-2 flex items-center justify-between text-[#64748b] text-[10px] font-mono select-none">
              <div className="flex items-center gap-1.5">
                <Terminal size={12} className="text-yellow-400" />
                <span>TERMINAL DE SAÍDA // SANDBOX</span>
              </div>
              <span className={`h-2 w-2 rounded-full ${
                consoleStatus === 'success' ? 'bg-green-400' : consoleStatus === 'fail' ? 'bg-red-400' : consoleStatus === 'running' ? 'bg-yellow-400 animate-ping' : 'bg-slate-500'
              }`} />
            </div>

            <div className="flex-grow p-4 font-mono text-xs text-green-400 overflow-y-auto whitespace-pre-wrap select-text leading-relaxed">
              <span className={
                consoleStatus === 'success' ? 'text-green-400' : consoleStatus === 'fail' ? 'text-red-400' : consoleStatus === 'running' ? 'text-yellow-300' : 'text-slate-400'
              }>
                {consoleLogs}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

