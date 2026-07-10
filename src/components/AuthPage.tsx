import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, ShieldAlert, ArrowLeft, Check, Lock, User, Mail } from 'lucide-react';

interface AuthPageProps {
  initialTab: 'login' | 'register';
  onBack: () => void;
  onLogin: (email: string, senha: string) => Promise<{ sucesso: boolean; mensagem?: string }>;
  onRegister: (nome: string, email: string, senha: string) => Promise<{ sucesso: boolean; mensagem?: string }>;
}

export default function AuthPage({ initialTab, onBack, onLogin, onRegister }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setNome('');
    setEmail('');
    setSenha('');
    setErro(null);
    setSucesso(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setSucesso(null);
    setLoading(true);

    try {
      if (activeTab === 'login') {
        const res = await onLogin(email, senha);
        if (!res.sucesso) {
          setErro(res.mensagem || 'Credenciais inválidas.');
        }
      } else {
        const res = await onRegister(nome, email, senha);
        if (res.sucesso) {
          setSucesso(res.mensagem || 'Avatar criado com sucesso! Redirecionando...');
          setTimeout(() => {
            setActiveTab('login');
            setSenha('');
            setErro(null);
            setSucesso(null);
          }, 1500);
        } else {
          setErro(res.mensagem || 'Ocorreu um erro no cadastro.');
        }
      }
    } catch (e: any) {
      setErro('Erro de conexão ou sistema.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-container" className="min-h-screen bg-[#070913] text-[#e2e8f0] font-sans flex flex-col justify-center items-center px-6 relative py-12">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-[30%] h-[30%] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[35%] h-[35%] bg-yellow-900/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Back button */}
      <button 
        id="btn-voltar-home"
        onClick={onBack}
        className="absolute top-6 left-6 text-[#94a3b8] hover:text-white transition duration-200 flex items-center gap-2 text-sm font-mono cursor-pointer"
      >
        <ArrowLeft size={16} />
        SYS.SAIR
      </button>

      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 font-mono font-bold text-2xl tracking-tight text-white mb-2">
            <span className="text-yellow-400">🐍</span> PYTHON_INTERATIVO
          </div>
          <p className="text-[#64748b] text-sm font-mono">SYS.INITIAL_SESSION_PORT_3000</p>
        </div>

        {/* Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#0b0f19] border border-[#1e2943] rounded-xl shadow-2xl p-6 relative overflow-hidden"
        >
          {/* Header tabs */}
          <div className="flex border-b border-[#1e2943] mb-6">
            <button
              id="tab-login"
              type="button"
              onClick={() => { setActiveTab('login'); resetForm(); }}
              className={`flex-1 py-3 text-center font-mono font-bold text-sm tracking-wide transition duration-150 border-b-2 cursor-pointer ${
                activeTab === 'login' 
                  ? 'border-yellow-400 text-yellow-400' 
                  : 'border-transparent text-[#64748b] hover:text-[#94a3b8]'
              }`}
            >
              SYS.LOGIN
            </button>
            <button
              id="tab-register"
              type="button"
              onClick={() => { setActiveTab('register'); resetForm(); }}
              className={`flex-1 py-3 text-center font-mono font-bold text-sm tracking-wide transition duration-150 border-b-2 cursor-pointer ${
                activeTab === 'register' 
                  ? 'border-yellow-400 text-yellow-400' 
                  : 'border-transparent text-[#64748b] hover:text-[#94a3b8]'
              }`}
            >
              SYS.CADASTRAR
            </button>
          </div>

          {/* Feedback alerts */}
          {erro && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-950/40 border border-red-500/20 text-red-400 rounded-lg text-xs font-mono flex items-start gap-2"
            >
              <ShieldAlert size={16} className="shrink-0 mt-0.5" />
              <span>{erro}</span>
            </motion.div>
          )}

          {sucesso && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-green-950/40 border border-green-500/20 text-green-400 rounded-lg text-xs font-mono flex items-start gap-2"
            >
              <Check size={16} className="shrink-0 mt-0.5 bg-green-500/10 p-0.5 rounded-full" />
              <span>{sucesso}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'register' && (
              <div id="field-nome">
                <label className="block text-xs font-mono text-[#64748b] uppercase tracking-wider mb-1.5">Nome do Avatar</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3 text-[#475569]" />
                  <input
                    id="input-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex: Guido van Rossum"
                    className="w-full bg-[#070913] border border-[#1e2943] focus:border-yellow-400 rounded-lg py-2.5 pl-10 pr-4 text-sm text-[#e2e8f0] font-mono focus:outline-none transition duration-150"
                  />
                </div>
              </div>
            )}

            <div id="field-email">
              <label className="block text-xs font-mono text-[#64748b] uppercase tracking-wider mb-1.5">Endereço de E-mail</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-3 text-[#475569]" />
                <input
                  id="input-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ex: programador@python.org"
                  className="w-full bg-[#070913] border border-[#1e2943] focus:border-yellow-400 rounded-lg py-2.5 pl-10 pr-4 text-sm text-[#e2e8f0] font-mono focus:outline-none transition duration-150"
                />
              </div>
            </div>

            <div id="field-senha">
              <label className="block text-xs font-mono text-[#64748b] uppercase tracking-wider mb-1.5">Senha de Acesso</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-3 text-[#475569]" />
                <input
                  id="input-senha"
                  type="password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Mínimo 4 caracteres"
                  minLength={4}
                  className="w-full bg-[#070913] border border-[#1e2943] focus:border-yellow-400 rounded-lg py-2.5 pl-10 pr-4 text-sm text-[#e2e8f0] font-mono focus:outline-none transition duration-150"
                />
              </div>
            </div>

            <button
              id="btn-submeter-auth"
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:bg-yellow-500/40 disabled:text-[#070913]/60 text-[#070913] font-bold py-3 px-4 rounded-lg shadow-md transition duration-200 text-sm font-mono tracking-wide cursor-pointer"
            >
              {loading 
                ? (activeTab === 'login' ? 'CONECTANDO...' : 'ALOCANDO REGISTRO...') 
                : (activeTab === 'login' ? 'EXECUTE LOGIN.SYS' : 'ALLOCATE NEW AVATAR')}
            </button>
          </form>
        </motion.div>

        {activeTab === 'login' && (
          <p className="text-center text-[#475569] text-[11px] font-mono mt-4 leading-relaxed">
            Dica de demonstração: crie um avatar novo na aba <strong>SYS.CADASTRAR</strong>.<br />
            Se você já exportou seu save anteriormente, clique em <strong>SYS.SAIR</strong> e depois em <strong>Carregar Save</strong> na página inicial.
          </p>
        )}
      </div>
    </div>
  );
}
