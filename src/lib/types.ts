export interface Niche {
  id: string
  nome: string
  slug: string
  campos_catalogo_extra: NicheField[]
  perguntas_padrao: NicheQuestion[]
}

export interface NicheField {
  key: string
  label: string
  type: "select" | "text"
  options?: string[]
}

export interface NicheQuestion {
  pergunta: string
  opcoes: string[]
}

export interface Account {
  id: string
  owner_id: string
  nome_negocio: string | null
  subdominio: string | null
  niche_id: string | null
  plano: string | null
  status_assinatura: string
  acesso_liberado: boolean
  criado_em: string
}

export interface CatalogItem {
  id: string
  account_id: string
  nome: string
  preco: number | null
  nivel: string | null
  objetivo: string | null
  dor_que_resolve: string | null
  tipo: "produto" | "servico"
  atributos_extra: Record<string, string>
  ativo: boolean
}

export type BioBlockType = "texto" | "link" | "produto" | "imagem" | "video" | "destaque"

export interface BioBlock {
  id: string
  account_id: string
  tipo: BioBlockType
  conteudo: Record<string, string>
  ordem: number
  ativo: boolean
}

export interface ConciergeFlow {
  id: string
  account_id: string
  niche_id_origem: string | null
  perguntas: NicheQuestion[]
}

export interface Lead {
  id: string
  nome: string | null
  whatsapp: string | null
  email: string | null
  produto_recomendado_id: string | null
  status: "novo" | "contatado" | "convertido"
  criado_em: string
}

export const PLAN_CATALOG_LIMITS: Record<string, number | null> = {
  starter: 4,
  pro: null,
  elite: null,
}
