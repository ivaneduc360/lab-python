import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Lightbulb, 
  Play, 
  Cpu, 
  AlertCircle, 
  CheckCircle, 
  ChevronRight,
  Code2
} from 'lucide-react';
import { Challenge, Module } from '../types';

interface EditorPageProps {
  module: Module;
  challenges: Challenge[];
  currentChallenge: Challenge;
  concluidosNoModulo: number;
  onBack: () => void;
  onSubmitAnswer: (codigo: string) => Promise<{ sucesso: boolean; mensagem?: string; dica?: string; xp?: number }>;
  onNextChallenge: (next: Challenge | null) => void;
}

export default function EditorPage({
  module,
  challenges,
  currentChallenge,
  concluidosNoModulo,
  onBack,
  onSubmitAnswer,
  onNextChallenge
}: EditorPageProps) {
  const [code, setCode] = useState(currentChallenge.codigo_inicial);
  const [showHint, setShowHint] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string>('>>> Pronto para execução. Toque em EXECUTAR SCRIPT.');
  const [consoleStatus, setConsoleStatus] = useState<'idle' | 'running' | 'success' | 'fail'>('idle');
  const [submitting, setSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Sincronizar o código inicial ao mudar de desafio
  useEffect(() => {
    setCode(currentChallenge.codigo_inicial);
    setShowHint(false);
    setConsoleLogs('>>> Pronto para execução. Toque em EXECUTAR SCRIPT.');
    setConsoleStatus('idle');
    setSubmitting(false);
  }, [currentChallenge]);

  // Contar linhas para o painel lateral do editor
  const lines = code.split('\n');
  const lineCount = Math.max(lines.length, 1);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Suportar a tecla Tab para identação de 4 espaços
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      
      // Recolocar o cursor após a inserção dos espaços
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
    }
  };

  const handleExecute = async () => {
    setSubmitting(true);
    setConsoleStatus('running');
    setConsoleLogs('>>> python interpreter.py\nCARREGANDO AMBIENTE INTERATIVO...\nRODANDO SCRIPT EM MODO DE TESTE...\n\n');

    // Dar um delay realista para o "feel" de execução de código
    await new Promise((resolve) => setTimeout(resolve, 800));

    const res = await onSubmitAnswer(code);

    if (res.sucesso) {
      setConsoleStatus('success');
      let logs = '>>> python interpreter.py\n';
      if (currentChallenge.saida_esperada) {
        logs += `${currentChallenge.saida_esperada}\n\n`;
      }
      logs += `--------------------------------------------------\n`;
      logs += `STATUS: SUCESSO - SINAL VERDE (100% CORRETO)\n`;
      logs += `RESULTADO: ${res.mensagem || 'Excelente trabalho!'}\n`;
      logs += `RECOMPENSA: +${res.xp || 20} XP adicionados à sua conta.`;
      setConsoleLogs(logs);

      // Avançar de desafio após um curto intervalo
      setTimeout(() => {
        const index = challenges.findIndex((c) => c.id === currentChallenge.id);
        const nextChallenge = index + 1 < challenges.length ? challenges[index + 1] : null;
        onNextChallenge(nextChallenge);
      }, 2500);

    } else {
      setConsoleStatus('fail');
      let logs = '>>> python interpreter.py\n';
      logs += `Traceback (most recent call last):\n`;
      logs += `  File "main.py", line 1, in <module>\n`;
      logs += `AssertionError: Código incorreto ou incompleto para os critérios do desafio.\n\n`;
      logs += `SINAL VERMELHO: ${res.mensagem || 'Hum, algo deu errado.'}\n`;
      if (res.dica) {
        logs += `DICA DE DIAGNÓSTICO: ${res.dica}`;
      }
      setConsoleLogs(logs);
      setSubmitting(false);
    }
  };

  const currentChallengeIndex = challenges.findIndex((c) => c.id === currentChallenge.id) + 1;
  const progressPercent = (concluidosNoModulo / challenges.length) * 100;

  return (
    <div id="editor-container" className="min-h-screen bg-[#070913] text-[#e2e8f0] font-sans flex flex-col">
      
      {/* Editor Top Navigation */}
      <nav className="border-b border-[#1e2943] bg-[#0b0f19] px-6 py-4 flex items-center justify-between">
        <button
          id="btn-voltar-dash"
          onClick={onBack}
          className="bg-[#0f172a] hover:bg-[#1e293b] text-[#94a3b8] hover:text-white border border-[#334155]/60 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft size={14} />
          TRILHA
        </button>

        <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-yellow-400 font-bold shrink-0">
          <span>{module.titulo}</span>
        </div>

        <div className="w-24 md:w-32 text-right hidden sm:block">
          <span className="text-[10px] font-mono text-[#64748b]">SYS.ACTIVE_IDE</span>
        </div>
      </nav>

      {/* Main split workarea */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 overflow-hidden h-[calc(100vh-57px)]">
        
        {/* Left pane: Lessons and Instructions */}
        <div id="pane-instrucoes" className="lg:col-span-4 border-r border-[#1e2943] bg-[#0b0f19]/40 p-6 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-yellow-400/10 text-yellow-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-yellow-500/20">
                DESAFIO {currentChallengeIndex}/{challenges.length}
              </span>
              <span className="text-xs font-mono text-green-400 font-bold flex items-center gap-1">
                +{currentChallenge.xp_recompensa} XP
              </span>
            </div>

            <h3 id="titulo-desafio" className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Code2 size={18} className="text-yellow-400 shrink-0" />
              {currentChallenge.titulo}
            </h3>

            {/* Instruction description */}
            <div className="text-sm text-[#94a3b8] leading-relaxed mb-6 whitespace-pre-wrap" id="desc-desafio">
              {currentChallenge.descricao}
            </div>

            {/* Exemplo de Código */}
            {currentChallenge.exemplo_codigo && (
              <div id="code-example-box" className="mb-6">
                <span className="block text-xs font-mono text-[#64748b] uppercase tracking-wider mb-2">Exemplo Pythônico:</span>
                <pre className="bg-[#070913] border border-[#1e2943]/60 rounded-lg p-3 font-mono text-xs text-blue-300 overflow-x-auto select-all">
                  <code>{currentChallenge.exemplo_codigo}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Dica Section */}
          <div className="pt-4 border-t border-[#1e2943]/40">
            <button
              id="btn-pedir-dica"
              onClick={() => setShowHint(!showHint)}
              className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-yellow-400 hover:text-yellow-300 border border-yellow-500/10 hover:border-yellow-500/20 py-2.5 px-4 rounded-lg text-xs font-mono font-bold transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Lightbulb size={14} className={showHint ? 'animate-bounce' : ''} />
              {showHint ? 'OCULTAR DICA' : 'SOLICITAR AJUDA'}
            </button>

            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 p-3 bg-yellow-500/5 border border-yellow-500/10 text-yellow-200/90 rounded-lg text-xs font-mono leading-relaxed flex items-start gap-2 overflow-hidden"
                  id="dica-content"
                >
                  <Lightbulb size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                  <span>{currentChallenge.dica}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right pane: Code Editor and Terminal */}
        <div id="pane-editor-workspace" className="lg:col-span-8 flex flex-col h-full bg-[#070913]">
          
          {/* Editor Area */}
          <div className="flex-grow flex flex-col min-h-0 relative">
            {/* Header subbar */}
            <div className="bg-[#0b0f19]/60 border-b border-[#1e2943]/60 px-4 py-2 flex items-center justify-between text-[#64748b] text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span>main.py</span>
              </div>
              <div className="flex items-center gap-3">
                <span>Progresso do Módulo:</span>
                <div className="w-20 h-1.5 bg-[#070913] rounded-full overflow-hidden border border-[#1e2943]/40">
                  <div 
                    className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span>{concluidosNoModulo}/{challenges.length}</span>
              </div>
            </div>

            {/* Simulated IDE Editor */}
            <div className="flex-grow flex font-mono text-sm relative overflow-auto min-h-0">
              {/* Line Numbers Column */}
              <div className="w-12 bg-[#070913] border-r border-[#1e2943]/40 py-4 text-right pr-3 select-none text-[#334155] text-xs font-mono leading-6">
                {Array.from({ length: lineCount }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Textarea Code Input */}
              <textarea
                ref={textareaRef}
                id="code-editor-area"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoFocus
                className="flex-grow bg-transparent text-yellow-400/90 font-mono text-sm leading-6 p-4 focus:outline-none resize-none overflow-y-auto whitespace-pre h-full"
                placeholder="# Escreva seu código Python aqui..."
              />
            </div>

            {/* Run Button floating inside workspace */}
            <div className="absolute right-6 bottom-4 z-10">
              <button
                id="btn-executar-script"
                onClick={handleExecute}
                disabled={submitting}
                className="bg-yellow-400 hover:bg-yellow-300 disabled:bg-[#1e293b] text-[#070913] disabled:text-[#64748b] font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-yellow-400/20 transition duration-150 flex items-center gap-2 font-mono text-xs cursor-pointer"
              >
                <Play size={14} className={submitting ? 'animate-spin' : 'fill-current'} />
                {submitting ? 'PROCESSANDO...' : 'EXECUTAR SCRIPT'}
              </button>
            </div>
          </div>

          {/* Console Output Terminal */}
          <div id="terminal-console-box" className="h-48 border-t border-[#1e2943] bg-[#070913] flex flex-col shrink-0 min-h-[160px]">
            <div className="bg-[#0b0f19] border-b border-[#1e2943]/40 px-4 py-2 flex items-center justify-between text-[#64748b] text-[10px] font-mono select-none">
              <div className="flex items-center gap-1.5">
                <Cpu size={12} className="text-yellow-400" />
                <span>TERMINAL_OUTPUT // PYTHON_SHELL</span>
              </div>
              <span className={`h-2 w-2 rounded-full ${
                consoleStatus === 'success' 
                  ? 'bg-green-400' 
                  : consoleStatus === 'fail' 
                    ? 'bg-red-400' 
                    : consoleStatus === 'running' 
                      ? 'bg-yellow-400 animate-ping' 
                      : 'bg-slate-500'
              }`} />
            </div>

            <div className="flex-grow p-4 font-mono text-xs text-green-400 overflow-y-auto whitespace-pre-wrap select-text leading-relaxed">
              <span className={
                consoleStatus === 'success' 
                  ? 'text-green-400' 
                  : consoleStatus === 'fail' 
                    ? 'text-red-400' 
                    : consoleStatus === 'running' 
                      ? 'text-yellow-300' 
                      : 'text-slate-400'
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
