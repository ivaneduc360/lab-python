import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Download, 
  LogOut, 
  Lock, 
  Play, 
  CheckCircle2, 
  Bolt, 
  ChevronRight,
  BookOpen,
  Info,
  Terminal
} from 'lucide-react';
import { Module, Competitor, UserState } from '../types';

interface DashboardProps {
  user: UserState;
  modules: (Module & { total_desafios: number; desafios_concluidos: number })[];
  competitors: Competitor[];
  onSelectModule: (slug: string) => void;
  onExport: () => void;
  onLogout: () => void;
  onOpenSandbox: () => void;
}

export default function Dashboard({ 
  user, 
  modules, 
  competitors, 
  onSelectModule, 
  onExport, 
  onLogout,
  onOpenSandbox
}: DashboardProps) {
  
  // Encontrar o ID do primeiro módulo não concluído
  const proximoModuloId = modules
    .slice()
    .sort((a, b) => a.ordem - b.ordem)
    .find(m => m.desafios_concluidos < m.total_desafios)?.id || 1;

  return (
    <div id="dashboard-container" className="min-h-screen bg-[#070913] text-[#e2e8f0] font-sans pb-16">
      
      {/* Dynamic Header */}
      <nav className="border-b border-[#1e2943] bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-6xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐍</span>
            <span className="font-mono font-bold tracking-wider text-white">PYTHON_INTERATIVO</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="btn-sandbox-top"
              onClick={onOpenSandbox}
              title="Abrir Sandbox Livre de Programação"
              className="bg-[#0f172a] hover:bg-[#1e293b] text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Terminal size={14} />
              SANDBOX LIVRE
            </button>
            <button
              id="btn-export-top"
              onClick={onExport}
              title="Exportar backup (.json)"
              className="bg-[#0f172a] hover:bg-[#1e293b] text-yellow-400 border border-yellow-400/20 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={14} />
              EXPORTAR SAVE
            </button>
            <button
              id="btn-logout-top"
              onClick={onLogout}
              className="bg-[#0f172a] hover:bg-red-950/30 text-red-400 border border-red-500/10 p-1.5 rounded-lg transition cursor-pointer"
              title="Fazer Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 mt-8 max-w-6xl">
        {/* User Card */}
        <div id="profile-banner" className="bg-[#0b0f19] border border-[#1e2943] rounded-2xl p-6 mb-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-yellow-400 to-blue-500 flex items-center justify-center text-3xl shadow-lg border border-white/10 shrink-0">
              🧙‍♂️
            </div>
            <div>
              <div className="flex items-center flex-col md:flex-row gap-2 mb-1">
                <h2 className="text-xl font-extrabold text-white">{user.nome}</h2>
                <span className="bg-yellow-400/10 text-yellow-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-yellow-500/20">
                  {user.patente}
                </span>
              </div>
              <p className="text-xs font-mono text-[#64748b]">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center px-6 py-2 bg-[#070913] border border-[#1e2943]/60 rounded-xl">
              <span className="block text-[10px] font-mono text-[#64748b] uppercase tracking-wider mb-0.5">Pontuação</span>
              <span className="text-2xl font-mono font-extrabold text-white flex items-center justify-center gap-1.5">
                <Bolt size={18} className="text-yellow-400 fill-yellow-400" />
                {user.xp_total} <span className="text-xs font-normal text-[#64748b]">XP</span>
              </span>
            </div>
          </div>
        </div>

        {/* Sandbox Callout Banner */}
        <div className="bg-[#1e293b]/30 border border-blue-500/10 rounded-xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg shrink-0 border border-blue-500/20">
              <Terminal size={18} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-0.5">Editor Sandbox Livre Instalado! 🚀</h4>
              <p className="text-xs text-[#94a3b8] leading-relaxed">
                Quer testar seus próprios códigos fora dos desafios? Experimente o nosso Sandbox livre de Python para praticar, criar arquivos <code>.py</code> e salvar localmente!
              </p>
            </div>
          </div>
          <button
            id="btn-dashboard-sandbox-banner"
            onClick={onOpenSandbox}
            className="w-full md:w-auto bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 rounded-lg text-xs font-mono transition shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Play size={12} className="fill-current" />
            ABRIR EDITOR LIVRE
          </button>
        </div>

        {/* Sync Info Banner */}
        <div className="bg-[#1e1b4b]/20 border border-indigo-500/20 rounded-xl p-3 mb-8 flex items-start gap-2.5 text-xs text-indigo-300">
          <Info size={16} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-mono">
              <strong>PERSISTÊNCIA LOCAL ATIVA:</strong> Seu progresso está salvo automaticamente no navegador. Use o botão <strong>EXPORTAR SAVE</strong> para baixar o arquivo <code>.json</code> e manter seu progresso seguro para retomar em outros computadores usando o assistente inicial!
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Module Map Section */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-mono text-[#64748b] uppercase tracking-wider mb-6 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-400" />
              Trilha de Aprendizagem Python
            </h3>

            <div id="trail-map" className="space-y-4">
              {modules.map((m) => {
                const isCompleted = m.desafios_concluidos === m.total_desafios;
                const isUnlocked = m.ordem === 1 || m.desafios_concluidos > 0 || m.ordem - 1 <= modules.findIndex(x => x.id === proximoModuloId);
                
                let cardClass = '';
                let statusLabel = '';
                let iconElement = null;

                if (isCompleted) {
                  cardClass = 'border-green-500/30 bg-green-950/5 hover:bg-green-950/10 text-green-200';
                  statusLabel = 'Concluído';
                  iconElement = <CheckCircle2 size={20} className="text-green-400 fill-green-400/20" />;
                } else if (isUnlocked) {
                  cardClass = 'border-yellow-400/30 bg-yellow-400/[0.01] hover:bg-yellow-400/[0.04] text-[#e2e8f0] cursor-pointer ring-1 ring-yellow-400/5';
                  statusLabel = 'Em progresso';
                  iconElement = <Play size={20} className="text-yellow-400 fill-yellow-400/20 animate-pulse" />;
                } else {
                  cardClass = 'border-[#1e2943]/60 bg-[#0b0f19]/40 text-[#475569] opacity-60';
                  statusLabel = 'Bloqueado';
                  iconElement = <Lock size={20} className="text-[#334155]" />;
                }

                return (
                  <motion.div
                    id={`module-card-${m.id}`}
                    key={m.id}
                    whileHover={isUnlocked ? { x: 4 } : {}}
                    transition={{ duration: 0.2 }}
                    onClick={() => isUnlocked && onSelectModule(m.slug)}
                    className={`border rounded-xl p-4 md:p-5 flex items-center justify-between gap-4 transition-all duration-200 select-none ${cardClass}`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Badge Ordem */}
                      <div className={`w-8 h-8 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 border ${
                        isCompleted 
                          ? 'border-green-500/30 bg-green-500/10 text-green-400' 
                          : isUnlocked 
                            ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400' 
                            : 'border-[#1e2943] bg-[#070913] text-[#475569]'
                      }`}>
                        {String(m.ordem).padStart(2, '0')}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-sm md:text-base text-white">{m.titulo}</h4>
                          <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                            isCompleted 
                              ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                              : isUnlocked 
                                ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-500/20' 
                                : 'bg-[#1e2943] text-[#475569]'
                          }`}>
                            {m.categoria}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-[#64748b]">
                          <span className="font-mono">
                            Desafios: <strong className="text-white">{m.desafios_concluidos}</strong>/{m.total_desafios}
                          </span>
                          <span className="text-[#1e2943]">•</span>
                          {/* Progress micro-bar */}
                          <div className="w-16 md:w-24 h-1.5 bg-[#070913] rounded-full overflow-hidden border border-[#1e2943]/40">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${isCompleted ? 'bg-green-400' : 'bg-yellow-400'}`}
                              style={{ width: `${(m.desafios_concluidos / m.total_desafios) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono hidden md:inline text-[#64748b]">
                        {statusLabel}
                      </span>
                      {iconElement}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Ranking Section */}
          <div className="lg:col-span-1">
            <h3 className="text-sm font-mono text-[#64748b] uppercase tracking-wider mb-6 flex items-center gap-2">
              <Trophy size={16} className="text-yellow-400" />
              Top 5 Programadores
            </h3>

            <div id="leaderboard" className="bg-[#0b0f19] border border-[#1e2943] rounded-2xl overflow-hidden shadow-xl">
              <div className="p-4 border-b border-[#1e2943] bg-[#0c1322] flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#94a3b8]">RANKING DE OPERADORES</span>
                <span className="text-[10px] font-mono text-yellow-400 animate-pulse">● LIVE STATUS</span>
              </div>

              <div className="divide-y divide-[#1e2943]/60">
                {competitors.map((c, i) => {
                  const isUser = c.isYou;
                  const rankNum = i + 1;
                  let rankColor = 'text-[#64748b]';
                  let medal = '';

                  if (rankNum === 1) {
                    rankColor = 'text-yellow-400 font-extrabold';
                    medal = '🥇';
                  } else if (rankNum === 2) {
                    rankColor = 'text-slate-300 font-extrabold';
                    medal = '🥈';
                  } else if (rankNum === 3) {
                    rankColor = 'text-amber-600 font-extrabold';
                    medal = '🥉';
                  }

                  return (
                    <div 
                      key={i} 
                      className={`p-4 flex items-center justify-between gap-3 transition ${
                        isUser ? 'bg-yellow-400/[0.03] border-l-2 border-l-yellow-400' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Rank indicator */}
                        <div className="w-7 text-center font-mono">
                          {medal ? (
                            <span className="text-base">{medal}</span>
                          ) : (
                            <span className={`text-sm ${rankColor}`}>#{rankNum}</span>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-sm font-semibold text-white ${isUser ? 'text-yellow-400 font-bold' : ''}`}>
                              {c.nome}
                            </span>
                            {isUser && (
                              <span className="text-[9px] font-mono bg-yellow-400/15 text-yellow-400 px-1 py-0.2 rounded font-bold">
                                VOCÊ
                              </span>
                            )}
                          </div>
                          <span className="block text-[10px] font-mono text-[#475569]">{c.patente}</span>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-bold text-yellow-400 bg-yellow-400/5 border border-yellow-500/10 px-2 py-1 rounded-md">
                        {c.xp_total} XP
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
