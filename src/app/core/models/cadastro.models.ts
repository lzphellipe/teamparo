/** Modelos do cadastro de famílias atípicas. */

export type Diagnostico = 'TEA' | 'TDAH' | 'TAG' | 'Síndrome de Down' | 'Deficiência intelectual' | 'Em investigação' | 'Outro';

export type Apoio =
  | 'Grupos de apoio'
  | 'Orientação sobre diagnóstico'
  | 'Inclusão escolar'
  | 'Orientação jurídica / direitos'
  | 'Encaminhamento para terapias'
  | 'Atividades socioemocionais';

/** Dados enviados pelo formulário de cadastro. */
export interface CadastroFamilia {
  // Responsável
  responsavelNome: string;
  parentesco: string;
  email: string;
  telefone: string;
  cidade: string;
  uf: string;

  // Pessoa atípica
  pessoaNome: string;
  nascimento: string;        // yyyy-mm-dd
  diagnosticos: Diagnostico[];
  temLaudo: boolean;
  emAcompanhamento: boolean;

  // Necessidades
  apoios: Apoio[];
  observacoes?: string;

  // LGPD
  consentimento: boolean;
}
