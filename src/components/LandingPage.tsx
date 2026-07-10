import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Code2, Sparkles, FolderOpen, ArrowRight, BookOpen } from 'lucide-react';

interface LandingPageProps {
  onStart: (action: 'login' | 'register') => void;
  onImport: () => void;
}

export default function LandingPage({ onStart, onImport }: LandingPageProps) {
  const [terminalText, setTerminalText] = useState('');
  const fullText = `Python 3.12.3 (main, Apr 17 2026, 10:59:33)
[GCC 11.2.0] on linux
Type "help", "copyright", "credits" or "license" for more information.
>>> import python_interativo
>>> python_interativo.inicializar_sistema()
Carregando módulos de aprendizado... ok
Status: Aguardando novo programador..._`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTerminalText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="landing-container" className="min-h-screen bg-[#070913] text-[#e2e8f0] font-sans flex flex-col justify-between relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-yellow-900/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Hero */}
      <div className="container mx-auto px-6 pt-24 pb-16 flex-grow flex flex-col justify-center items-center max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 text-yellow-400 rounded-full border border-yellow-500/20 text-xs font-mono mb-4">
            <Sparkles size={12} />
            APRENDIZADO 100% INTERATIVO
          </div>
        </motion.div>

        {/* Pseudo terminal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-3xl bg-[#0b0f19] border border-[#1e2943] rounded-xl shadow-2xl p-6 font-mono text-sm text-green-400 mb-8 relative"
        >
          <div className="flex items-center justify-between border-b border-[#1e2943]/60 pb-3 mb-4 text-[#64748b]">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
              <span className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
              <span className="w-3 h-3 rounded-full bg-[#10b981]/60" />
            </div>
            <span className="text-xs">python_interpreter_v3.py</span>
          </div>
          <pre className="whitespace-pre-wrap select-none min-h-[160px]">{terminalText}</pre>
        </motion.div>

        {/* Text Headers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mb-10 max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Domine <span className="text-yellow-400">Python</span> de Forma Interativa
          </h1>
          <p className="text-[#94a3b8] text-lg leading-relaxed">
            Escreva código real no seu navegador, passe nos desafios, acumule XP e evolua da patente de iniciante até lenda da programação.
          </p>
        </motion.div>

        {/* Interactive Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
        >
          <button 
            id="btn-iniciar-jornada"
            onClick={() => onStart('register')}
            className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-[#070913] font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-yellow-400/20 transition duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Code2 size={18} />
            Criar Meu Avatar
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button 
            id="btn-carregar-save"
            onClick={onImport}
            className="flex-1 bg-transparent hover:bg-white/5 text-[#e2e8f0] border border-[#334155] font-bold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <FolderOpen size={18} className="text-blue-400" />
            Carregar Save
          </button>
        </motion.div>
      </div>

      {/* Grid Features */}
      <div className="bg-[#0b0f19]/40 border-t border-[#1e2943] py-10 w-full">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div id="feature-1" className="flex gap-4">
              <div className="p-3 bg-yellow-400/10 text-yellow-400 rounded-lg h-12 w-12 flex items-center justify-center shrink-0 border border-yellow-500/20">
                <BookOpen size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Aulas Curtas e Diretas</h4>
                <p className="text-sm text-[#94a3b8]">Explicações limpas, práticas e focadas no que realmente importa para quem está começando.</p>
              </div>
            </div>

            <div id="feature-2" className="flex gap-4">
              <div className="p-3 bg-blue-400/10 text-blue-400 rounded-lg h-12 w-12 flex items-center justify-center shrink-0 border border-blue-500/20">
                <Terminal size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Editor em Tempo Real</h4>
                <p className="text-sm text-[#94a3b8]">Submeta seu código para o console simulado e receba correções inteligentes na hora.</p>
              </div>
            </div>

            <div id="feature-3" className="flex gap-4">
              <div className="p-3 bg-green-400/10 text-green-400 rounded-lg h-12 w-12 flex items-center justify-center shrink-0 border border-green-500/20">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Sistema de Conquistas</h4>
                <p className="text-sm text-[#94a3b8]">Ganhe XP nos desafios de programação, mude de patente e dispute o ranking global.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 border-t border-[#1e2943]/40 text-xs text-[#475569] font-mono select-none">
        PYTHON_LEARNER_SHELL_V3.0 // CODING WORKSPACE ACTIVE
      </footer>
    </div>
  );
}
