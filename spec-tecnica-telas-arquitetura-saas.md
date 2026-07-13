# Especificação Técnica — SaaS Link na Bio com IA de Recomendação
*Construção via Claude Code + Antigravity*

Pra rodar sozinho em escala (self-service, sem você precisando mexer manualmente em cada cliente), o produto precisa de 4 blocos de telas separados — cada um com uma função diferente — mais a automação que liga eles. Vou detalhar os 4 blocos, o banco de dados por trás, o stack sugerido e a ordem de construção.

---

## 1. Os 4 blocos de telas

### Bloco A — Site público (marketing)
Quem vê: visitante que ainda não é cliente.
- Landing page (a copy que já fizemos)
- Página de preços
- Login / Cadastro

### Bloco B — Onboarding (self-service, sem intervenção humana)
Quem vê: pessoa que acabou de assinar.
1. Cadastro (nome, e-mail, senha — ou login via Google)
2. Escolha do plano + checkout (Stripe)
3. Setup guiado: nome do negócio, escolha do subdomínio (`seunegocio.produto.app`), upload de logo/cor
4. Cadastro do catálogo (primeiro produto/serviço)
5. Configuração do concierge (quais perguntas fazer — pode vir com um padrão pronto pra não travar o usuário)
6. Tela final: "sua bio está no ar" + link pra copiar e colar no Instagram/TikTok

Esse bloco é o mais crítico pra "funcionar sozinho": se o usuário consegue sair do zero até a bio publicada sem falar com você, o SaaS escala. Se travar em algum ponto, ele desiste ou vira suporte manual.

### Bloco C — Painel do cliente (área logada, dia a dia)
Quem vê: o dono do negócio/criador, depois que já configurou.
- **Home** — resumo rápido (visitas, leads, conversão da semana)
- **Editor da bio** — blocos arrastáveis + preview ao vivo
- **Catálogo** — CRUD de produtos/serviços (preço, nível, objetivo, dor que resolve)
- **Concierge** — editor das perguntas e das regras de recomendação
- **Dashboard unificada** — leads capturados + analytics + insights (especificado no documento anterior)
- **Conta** — perfil, domínio, trocar de plano, cancelar assinatura, forma de pagamento

### Bloco D — Página pública da bio (o que o cliente final vê)
Quem vê: o consumidor final, que clicou no link do Instagram/TikTok.
- Bio renderizada
- Fluxo do concierge (conversa curta, sem parecer formulário — ver spec anterior)
- Tela de recomendação com motivo + CTA
- Captura leve de contato (WhatsApp/e-mail)

### Bloco E — Painel administrativo (só pra você, dono do SaaS)
Esse é o que falta pra "rodar sozinho de verdade" — sem ele, cada problema de cliente vira mensagem manual pra você resolver no banco de dados.
- Lista de todas as contas/tenants (status, plano, data de cadastro)
- Métricas gerais do negócio (MRR, novos cadastros, churn, trial → pago)
- Ferramenta de suporte: entrar como um cliente pra ver o que ele vê, resetar senha, reenviar e-mail
- Gestão de planos e preços (mudar valor sem precisar mexer em código)
- Log de erros e de eventos importantes (assinatura cancelada, pagamento falhou, etc.)

---

## 2. O que precisa estar automatizado (sem isso, não escala)

| Gatilho | Ação automática |
|---|---|
| Usuário completa cadastro + pagamento | Cria a conta, provisiona o subdomínio, libera acesso ao painel |
| Stripe confirma pagamento recorrente | Mantém acesso ativo, renova o ciclo |
| Stripe avisa falha de pagamento | E-mail automático de cobrança + período de tolerância antes de suspender |
| Assinatura cancelada | Bloqueia o painel, mas mantém a bio pública por um tempo (ex: 15 dias) antes de desativar de vez |
| Visitante termina o concierge | Salva o lead na dashboard do cliente, dispara analytics |
| Fim do trial (se houver) | E-mail de aviso 2 dias antes + cobrança automática no fim |

Essa camada de automação (webhooks do Stripe, e-mails transacionais, provisionamento) é o que efetivamente separa "protótipo bonito" de "SaaS que roda sozinho". Ela pode ser construída direto em código (dentro do próprio Next.js/backend) ou, se quiser desacoplar, via n8n rodando ao lado como orquestrador de webhooks — mas com Claude Code construindo tudo, o mais direto é deixar isso como rotas de webhook na própria aplicação.

---

## 3. Stack sugerido (compatível com Claude Code / Antigravity)

- **Frontend:** Next.js (React) + Tailwind — ecossistema maduro, muita documentação, é onde agentes de código erram menos
- **Banco de dados + Auth + Storage:** Supabase (Postgres) — resolve auth, banco relacional e upload de imagem (logo, fotos de produto) numa ferramenta só, com bom suporte a multi-tenant via row-level security
- **Pagamento:** Stripe (assinaturas + webhooks de billing)
- **Hospedagem:** Vercel (frontend/backend) + Supabase (dados)
- **Motor de recomendação (concierge):** pode começar como regras determinísticas (if/else cruzando respostas x catálogo) e evoluir pra chamada à API da Anthropic quando o catálogo crescer e as regras fixas não derem conta da nuance
- **E-mails transacionais:** Resend ou Postmark (ambos simples de integrar via API)

Esse stack tem a vantagem de ser extremamente comum — Claude Code e o Antigravity vão ter muito mais precisão gerando código nele do que em algo mais nichado.

---

## 4. Banco de dados — tabelas principais

```
accounts (tenants)
  id, nome_negocio, subdominio, plano, status_assinatura,
  stripe_customer_id, criado_em

users
  id, account_id, nome, email, senha_hash, papel (dono/colaborador)

catalog_items
  id, account_id, nome, preco, nivel, objetivo, dor_que_resolve, ativo

concierge_flows
  id, account_id, perguntas (json), regras_de_recomendacao (json)

concierge_responses
  id, account_id, visitante_id, respostas (json), produto_recomendado_id, criado_em

leads
  id, account_id, nome, whatsapp, email, produto_recomendado_id,
  status (novo/contatado/convertido), criado_em

analytics_events
  id, account_id, tipo_evento (visita/clique/conversao), item_id, criado_em

subscriptions
  id, account_id, stripe_subscription_id, status, plano, proximo_vencimento
```

Multi-tenant: todo dado sensível carrega `account_id`, e o Supabase Row-Level Security garante que um cliente nunca vê dado de outro — isso é a base técnica de "cada assinante tem sua própria conta isolada".

---

## 5. Ordem de construção (pra prompar o Claude Code em fases)

**Fase 1 — Fundação**
Auth, criação de conta, multi-tenancy, integração Stripe (checkout + webhook), provisionamento automático de subdomínio.
*→ sem isso, nada mais funciona "sozinho".*

**Fase 2 — Editor da bio + catálogo**
CRUD de blocos da bio, CRUD de produtos/serviços, preview ao vivo, publicação no subdomínio.

**Fase 3 — Concierge**
Editor de perguntas no painel do cliente + motor de recomendação (começa com regras simples) + a página pública do fluxo (com o tom "invisível", sem cara de formulário).

**Fase 4 — Dashboard unificada**
Leads + analytics + insights, tudo numa tela só, puxando das tabelas `leads` e `analytics_events`.

**Fase 5 — Painel admin (interno)**
Visão geral de todas as contas, métricas de negócio, ferramenta de suporte.

**Fase 6 — Automações e polimento**
E-mails transacionais, tratamento de falha de pagamento, tela de erro/loading, testes de ponta a ponta do fluxo de cadastro → pagamento → bio publicada.

Cada fase pode virar um prompt/sessão de trabalho separada no Claude Code — construir a Fase 1 até funcionar de ponta a ponta antes de avançar evita retrabalho nas fases seguintes, porque tudo depende da base de auth + multi-tenancy + billing estar sólida.

---

## Próximo passo sugerido

Posso detalhar a Fase 1 em specs prontas pra colar direto num prompt do Claude Code (schema exato do banco, rotas de API, páginas necessárias) — quer que eu monte isso primeiro?
