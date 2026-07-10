export interface Challenge {
  id: number;
  modulo_id: number;
  titulo: string;
  descricao: string;
  codigo_inicial: string;
  regex_validacao: string;
  xp_recompensa: number;
  dica: string;
  explicacao_erro: string;
  exemplo_codigo?: string;
  // Opcional: Saída simulada esperada se passar no regex
  saida_esperada?: string;
}

export interface Module {
  id: number;
  ordem: number;
  slug: string;
  titulo: string;
  categoria: string;
  total_desafios: number;
}

export interface UserResponse {
  correto: boolean;
  xp_ganho: number;
  codigo_enviado: string;
}

export interface UserState {
  id: string;
  nome: string;
  email: string;
  xp_total: number;
  patente: string;
  respostas: Record<number, UserResponse>;
}

export interface Competitor {
  nome: string;
  xp_total: number;
  patente: string;
  isYou?: boolean;
}
