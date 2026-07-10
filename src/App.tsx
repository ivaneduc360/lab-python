import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import EditorPage from './components/EditorPage';
import SandboxPage from './components/SandboxPage';
import { MODULOS, DESAFIOS, getPatenteByXp } from './data/challenges';
import { UserState, Competitor, Module, Challenge, UserResponse } from './types';

const SAVE_FORMAT_TYPE = 'pratique-python-save';
const SAVE_VERSION = 1;

export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard' | 'editor' | 'sandbox'>('landing');
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  
  // Estado do usuário atual (carregado do localStorage se existir)
  const [user, setUser] = useState<UserState | null>(() => {
    const saved = localStorage.getItem('python_interativo_user_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Competidores fixos simulados + usuário corrente integrado
  const [competitors, setCompetitors] = useState<Competitor[]>([
    { nome: 'Ivan Sanches', xp_total: 340, patente: 'Ninja do Python' },
    { nome: 'Grace Hopper', xp_total: 280, patente: 'Ninja do Python' },
    { nome: 'Howard Bromberg', xp_total: 190, patente: 'Mestre de Algoritmos' },
    { nome: 'Betty Holberton', xp_total: 110, patente: 'Escritor de Scripts' },
  ]);

  // Sincronizar o estado do usuário com o localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('python_interativo_user_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('python_interativo_user_session');
    }
  }, [user]);

  // Atualizar ranking dinamicamente quando o XP do usuário muda
  useEffect(() => {
    const initialCompetitors = [
      { nome: 'Ivan Sanches', xp_total: 340, patente: 'Ninja do Python' },
      { nome: 'Grace Hopper', xp_total: 280, patente: 'Ninja do Python' },
      { nome: 'Howard Bromberg', xp_total: 190, patente: 'Mestre de Algoritmos' },
      { nome: 'Betty Holberton', xp_total: 110, patente: 'Escritor de Scripts' },
    ];

    if (user) {
      const userCompetitor: Competitor = {
        nome: user.nome,
        xp_total: user.xp_total,
        patente: user.patente,
        isYou: true
      };
      
      const combined = [...initialCompetitors, userCompetitor];
      combined.sort((a, b) => b.xp_total - a.xp_total);
      setCompetitors(combined);
    } else {
      setCompetitors(initialCompetitors);
    }
  }, [user?.xp_total, user?.nome, user?.patente]);

  // Estado para o editor
  const [selectedModuleSlug, setSelectedModuleSlug] = useState<string | null>(null);
  const [selectedChallengeId, setSelectedChallengeId] = useState<number | null>(null);

  // Registro de novos avatares
  const handleRegister = async (nome: string, email: string, senha: string) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    
    // Verificar se já existe um usuário com esse email no banco local (mock)
    const listSaved = localStorage.getItem('python_interativo_registered_users');
    let usersList: any[] = [];
    if (listSaved) {
      try { usersList = JSON.parse(listSaved); } catch (e) {}
    }

    if (usersList.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { sucesso: false, mensagem: 'Este endereço de e-mail já está registrado.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      nome,
      email,
      senha,
      xp_total: 0,
      patente: getPatenteByXp(0),
      respostas: {}
    };

    usersList.push(newUser);
    localStorage.setItem('python_interativo_registered_users', JSON.stringify(usersList));

    return { sucesso: true, mensagem: 'Avatar alocado com sucesso! Redirecionando...' };
  };

  // Login de usuários
  const handleLogin = async (email: string, senha: string) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const listSaved = localStorage.getItem('python_interativo_registered_users');
    let usersList: any[] = [];
    if (listSaved) {
      try { usersList = JSON.parse(listSaved); } catch (e) {}
    }

    const matchingUser = usersList.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
    );

    if (matchingUser) {
      setUser({
        id: matchingUser.id,
        nome: matchingUser.nome,
        email: matchingUser.email,
        xp_total: matchingUser.xp_total,
        patente: matchingUser.patente,
        respostas: matchingUser.respostas || {}
      });
      setView('dashboard');
      return { sucesso: true };
    }

    return { sucesso: false, mensagem: 'Acesso negado. Credenciais inválidas para o sistema.' };
  };

  // Validação do script do editor
  const handleValidateCode = async (codigo: string) => {
    if (!selectedChallengeId || !user) {
      return { sucesso: false, mensagem: 'Erro de sessão.' };
    }

    const desafio = DESAFIOS.find((d) => d.id === selectedChallengeId);
    if (!desafio) {
      return { sucesso: false, mensagem: 'Desafio inválido.' };
    }

    // Limpar espaços duplicados e normalizar para simplificar checagem regex
    const codigoLimpo = codigo.trim().replace(/\s+/g, ' ');
    let regex: RegExp;
    try {
      regex = new RegExp(desafio.regex_validacao, 'i');
    } catch (e) {
      return { sucesso: false, mensagem: 'Erro na regra de validação regex do sistema.' };
    }

    const passou = regex.test(codigo) || regex.test(codigoLimpo);

    if (passou) {
      const jaResolvido = user.respostas[desafio.id]?.correto;
      const xpGanho = jaResolvido ? 0 : desafio.xp_recompensa;

      const novasRespostas = {
        ...user.respostas,
        [desafio.id]: {
          correto: true,
          xp_ganho: desafio.xp_recompensa,
          codigo_enviado: codigo
        }
      };

      const novoXp = user.xp_total + xpGanho;
      const novaPatente = getPatenteByXp(novoXp);

      const novoUsuarioState = {
        ...user,
        xp_total: novoXp,
        patente: novaPatente,
        respostas: novasRespostas
      };

      setUser(novoUsuarioState);

      // Atualizar no banco de registros persistentes para que mantenha ao deslogar
      const listSaved = localStorage.getItem('python_interativo_registered_users');
      if (listSaved) {
        try {
          const list = JSON.parse(listSaved);
          const index = list.findIndex((u: any) => u.id === user.id);
          if (index !== -1) {
            list[index].xp_total = novoXp;
            list[index].patente = novaPatente;
            list[index].respostas = novasRespostas;
            localStorage.setItem('python_interativo_registered_users', JSON.stringify(list));
          }
        } catch (e) {}
      }

      return {
        sucesso: true,
        mensagem: 'Parabéns! Desafio concluído com sucesso.',
        xp: xpGanho
      };
    }

    return {
      sucesso: false,
      mensagem: 'Código incorreto ou incompleto.',
      dica: desafio.explicacao_erro
    };
  };

  // Exportação do save (.json)
  const handleExportSave = () => {
    if (!user) return;

    const payload = {
      tipo: SAVE_FORMAT_TYPE,
      versao: SAVE_VERSION,
      exportado_em: new Date().toISOString(),
      usuario: {
        nome: user.nome,
        email: user.email,
        xp_total: user.xp_total,
        patente: user.patente,
        respostas: user.respostas
      }
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const slug = user.nome.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `python-interativo-save-${slug || 'operador'}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  // Disparar input oculto para importar save
  const handleImportTrigger = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        const text = await file.text();
        const json = JSON.parse(text);

        if (!json || json.tipo !== SAVE_FORMAT_TYPE || !json.usuario || !json.usuario.email) {
          alert('Erro: O arquivo selecionado não é um arquivo de save válido do Python Interativo.');
          return;
        }

        const u = json.usuario;
        
        // Cadastrar ou atualizar no banco local de usuários cadastrados
        const listSaved = localStorage.getItem('python_interativo_registered_users') || '[]';
        let list = JSON.parse(listSaved);
        
        let existingUser = list.find((usr: any) => usr.email.toLowerCase() === u.email.toLowerCase());
        
        if (existingUser) {
          existingUser.nome = u.nome;
          existingUser.xp_total = u.xp_total;
          existingUser.patente = u.patente || getPatenteByXp(u.xp_total);
          existingUser.respostas = u.respostas || {};
        } else {
          existingUser = {
            id: 'imp_' + Date.now(),
            nome: u.nome,
            email: u.email,
            senha: 'save_imported_session',
            xp_total: u.xp_total,
            patente: u.patente || getPatenteByXp(u.xp_total),
            respostas: u.respostas || {}
          };
          list.push(existingUser);
        }

        localStorage.setItem('python_interativo_registered_users', JSON.stringify(list));

        // Logar o usuário importado
        setUser({
          id: existingUser.id,
          nome: existingUser.nome,
          email: existingUser.email,
          xp_total: existingUser.xp_total,
          patente: existingUser.patente,
          respostas: existingUser.respostas
        });
        setView('dashboard');

      } catch (err) {
        alert('Falha ao processar o arquivo. Certifique-se de que é um JSON válido.');
      }
    };
    input.click();
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  // Selecionar o módulo e carregar primeiro desafio não resolvido
  const handleSelectModule = (slug: string) => {
    const modulo = MODULOS.find((m) => m.slug === slug);
    if (!modulo || !user) return;

    setSelectedModuleSlug(slug);
    
    const moduloChallenges = DESAFIOS.filter((d) => d.modulo_id === modulo.id);
    const primeiroPendente = moduloChallenges.find((d) => !user.respostas[d.id]?.correto);
    
    const targetChallenge = primeiroPendente || moduloChallenges[moduloChallenges.length - 1];
    setSelectedChallengeId(targetChallenge.id);
    setView('editor');
  };

  return (
    <>
      {view === 'landing' && (
        <LandingPage 
          onStart={(action) => {
            setAuthTab(action);
            setView('auth');
          }}
          onImport={handleImportTrigger}
        />
      )}

      {view === 'auth' && (
        <AuthPage 
          initialTab={authTab}
          onBack={() => setView('landing')}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}

      {view === 'dashboard' && user && (
        <Dashboard 
          user={user}
          modules={MODULOS.map((m) => {
            const moduloChallenges = DESAFIOS.filter((d) => d.modulo_id === m.id);
            const concluidos = moduloChallenges.filter((d) => user.respostas[d.id]?.correto).length;
            return {
              ...m,
              desafios_concluidos: concluidos
            };
          })}
          competitors={competitors}
          onSelectModule={handleSelectModule}
          onExport={handleExportSave}
          onLogout={handleLogout}
          onOpenSandbox={() => setView('sandbox')}
        />
      )}

      {view === 'sandbox' && (
        <SandboxPage 
          onBack={() => setView('dashboard')}
        />
      )}

      {view === 'editor' && user && selectedModuleSlug && selectedChallengeId && (
        (() => {
          const modulo = MODULOS.find((m) => m.slug === selectedModuleSlug)!;
          const moduloChallenges = DESAFIOS.filter((d) => d.modulo_id === modulo.id);
          const currentChallenge = DESAFIOS.find((d) => d.id === selectedChallengeId)!;
          const concluidos = moduloChallenges.filter((d) => user.respostas[d.id]?.correto).length;

          return (
            <EditorPage 
              module={modulo}
              challenges={moduloChallenges}
              currentChallenge={currentChallenge}
              concluidosNoModulo={concluidos}
              onBack={() => setView('dashboard')}
              onSubmitAnswer={handleValidateCode}
              onNextChallenge={(nextChallenge) => {
                if (nextChallenge) {
                  setSelectedChallengeId(nextChallenge.id);
                } else {
                  // Módulo concluído! Voltar ao dashboard
                  setView('dashboard');
                }
              }}
            />
          );
        })()
      )}
    </>
  );
}
