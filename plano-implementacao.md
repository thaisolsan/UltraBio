# Plano de Ação — Linkbio IA
*Consolidação de `detalhamento-produto-linkbio-ia.md` + `spec-tecnica-telas-arquitetura-saas.md` + `estrutura-nichos-catalogo-concierge.md`*

Este documento traduz os 3 specs em um plano executável por fases, com o que já está feito, o que falta, e a ordem de construção.

---

## Onde estamos hoje

O que já existe neste repositório (`clonebio/`):

- **Bloco A parcial** — landing page de marketing em React 19 + Vite + Tailwind 4 + shadcn/ui, com hero animado (framer-motion), features, how-it-works, pricing, FAQ, footer
- Frontend puro, sem backend, sem banco de dados, sem auth, sem billing

Tudo que envolve conta de usuário, catálogo, concierge funcional, dashboard e admin **ainda não existe** — é o que este plano organiza.

---

## Fases (ordem de construção)

A ordem segue a spec técnica: cada fase depende da anterior estar sólida, porque tudo se apoia em auth + multi-tenancy + billing.

### Fase 0 — Landing page (marketing) ✅ em andamento
- [x] Hero, features, how it works, pricing (copy), FAQ, footer
- [ ] Copy final com nome de marca definitivo (hoje: placeholder "Linkbio IA")
- [ ] Página de preços dedicada (`/planos`) se necessário separar da landing

### Fase 1 — Fundação (bloqueia tudo o resto)
- Auth (cadastro, login, login via Google)
- Criação de conta (`accounts`) + multi-tenancy com Row-Level Security no Supabase
- Integração Stripe: checkout + webhooks (pagamento confirmado, falha, cancelamento)
- Provisionamento automático de subdomínio (`seunegocio.produto.app`)

**Critério de saída da fase:** um usuário consegue se cadastrar, pagar e ter uma conta isolada criada automaticamente, sem intervenção manual.

### Fase 2 — Editor da bio + catálogo
- CRUD de blocos da bio (texto, produto, link, imagem, vídeo, destaque)
- Preview ao vivo + publicação no subdomínio
- CRUD de catálogo (produtos/serviços) — **já nascendo com `atributos_extra` em JSON**, não com colunas fixas, para suportar nichos desde o início (evita retrabalho da Fase 3)

### Fase 3 — Concierge + Nichos
- Tabela `niches` com 5-6 templates iniciais (Advocacia, Nutrição, Criador de Conteúdo, Empreendedorismo Digital, Design, Genérico)
- Passo novo no onboarding: "Qual é a sua área?" → carrega template (perguntas padrão + campos extra do catálogo)
- Formulário de catálogo **dinâmico**, renderizado a partir de `campos_catalogo_extra` do nicho
- Editor de perguntas do concierge no painel (pré-carregado do nicho, editável)
- Motor de recomendação: começa com regras determinísticas (if/else cruzando respostas × catálogo); evolui para IA generativa (API Anthropic) quando o catálogo crescer
- Página pública do concierge com o tom **invisível** (sem "pergunta 1 de 3", sem barra de progresso, linguagem de conversa — ver seção 3 do doc de produto)

### Fase 4 — Dashboard unificada
Uma tela só (não um CRM de funil), com 3 blocos:
- **Leads** — lista, filtros, exportação CSV, atalho pro WhatsApp
- **Analytics** — cliques, taxa de conclusão do concierge, taxa de conversão, produto mais recomendado/convertido
- **Insights** — distribuição de respostas, tendência semana a semana, sugestões automáticas simples

### Fase 5 — Painel administrativo (interno, só para o dono do SaaS)
- Lista de todas as contas/tenants (status, plano, cadastro)
- Métricas de negócio: MRR, novos cadastros, churn, trial → pago
- Ferramenta de suporte: entrar como cliente, resetar senha, reenviar e-mail
- Gestão de planos/preços sem mexer em código
- **Gestão de templates de nicho** — criar/editar nicho, ativar/desativar, ver quantas contas usam cada um
- Log de erros e eventos importantes

### Fase 6 — Automações e polimento
- E-mails transacionais (Resend/Postmark): cobrança falhou, aviso de fim de trial, boas-vindas
- Regra de suspensão: assinatura cancelada → painel bloqueado, bio pública ativa por 15 dias → depois desativa
- Telas de erro/loading
- Testes de ponta a ponta: cadastro → pagamento → bio publicada → lead capturado

---

## Stack alvo (quando sair do front-only atual)

| Camada | Ferramenta |
|---|---|
| Frontend | Next.js + Tailwind (migração recomendada do Vite atual, ver nota abaixo) |
| Banco + Auth + Storage | Supabase (Postgres + RLS multi-tenant) |
| Pagamento | Stripe (assinaturas + webhooks) |
| Hospedagem | Vercel + Supabase |
| Motor de recomendação | Regras determinísticas → API Anthropic |
| E-mail transacional | Resend ou Postmark |

**Nota sobre stack:** a landing page atual está em Vite (SPA). A spec técnica recomenda Next.js por ser mais previsível para agentes de código e por facilitar SSR/rotas de API (webhooks) no mesmo projeto. Migrar a landing de Vite → Next.js antes da Fase 1 evita reescrever tudo depois — decisão a confirmar antes de começar a Fase 1.

---

## Banco de dados — visão consolidada

```
niches (templates de nicho)
  id, nome, slug, campos_catalogo_extra (json), perguntas_padrao (json), criado_em

accounts (tenants)
  id, nome_negocio, subdominio, niche_id, plano, status_assinatura,
  stripe_customer_id, criado_em

users
  id, account_id, nome, email, senha_hash, papel

catalog_items
  id, account_id, nome, preco, nivel, objetivo, dor_que_resolve,
  atributos_extra (json), ativo
  -- campos "duração" e "tipo: produto/serviço" já previstos para plugar Agendamento depois

concierge_flows
  id, account_id, niche_id_origem, perguntas (json), regras_de_recomendacao (json)

concierge_responses
  id, account_id, visitante_id, respostas (json), produto_recomendado_id, criado_em

leads
  id, account_id, nome, whatsapp, email, produto_recomendado_id, status, criado_em

analytics_events
  id, account_id, tipo_evento, item_id, criado_em

subscriptions
  id, account_id, stripe_subscription_id, status, plano, proximo_vencimento
```

Todo dado sensível carrega `account_id`; RLS do Supabase garante isolamento entre contas.

---

## Automações obrigatórias (não escala sem isso)

| Gatilho | Ação automática |
|---|---|
| Cadastro + pagamento confirmado | Cria conta, provisiona subdomínio, libera painel |
| Stripe confirma renovação | Mantém acesso ativo |
| Stripe avisa falha de pagamento | E-mail de cobrança + tolerância antes de suspender |
| Assinatura cancelada | Bloqueia painel, mantém bio pública 15 dias, depois desativa |
| Concierge concluído pelo visitante | Salva lead, dispara evento de analytics |
| Fim do trial | E-mail 2 dias antes + cobrança automática |

---

## Precificação (referência)

| Plano | 1º mês | A partir do 2º mês | Anual (equivalente) |
|---|---|---|---|
| Starter | R$29,90 | R$67/mês | R$56/mês |
| Pro | — | R$97/mês | R$81/mês |
| Elite | — | R$147/mês | R$122/mês |

Garantia incondicional de 7 dias mantida em todos os planos.

---

## Decisões em aberto (bloqueiam início da Fase 1)

1. **Nome e identidade da marca** — muda copy, domínio, e-mails transacionais
2. **Migrar Vite → Next.js antes da Fase 1, ou manter Vite e resolver webhooks num backend separado?**
3. **Motor de recomendação:** regras fixas no dia 1, ou IA generativa desde o início?
4. **Confirmar precificação** com 5-10 pessoas do público-alvo antes de travar

---

## Próximo passo recomendado

Curto prazo (esta sessão): fechar a Fase 0 — landing page com copy real do produto (feito a seguir).

Médio prazo: decidir os 4 pontos em aberto acima, depois detalhar a Fase 1 em specs prontas para prompar o Claude Code (schema exato, rotas de API, páginas) — sessão separada, porque é a fase que efetivamente inicia o desenvolvimento do produto (hoje só existe a landing page).
