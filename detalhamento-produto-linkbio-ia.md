# Detalhamento do Produto — Link na Bio com IA de Recomendação
*(nome provisório: [Nome do Produto] — troque pelo nome real que vocês escolherem)*

> Premissa: mesmo modelo de negócio do Linkcommerce (SaaS de link na bio para criadores e negócios venderem no Instagram/TikTok), com 3 diferenças propositais:
> 1. O mecanismo de perguntas fica **invisível** — o visitante não sente que está "respondendo um quiz", só recebe a recomendação certa.
> 2. CRM vira **uma dashboard única** que junta captura de leads (WhatsApp/e-mail) + analytics + insights.
> 3. **Sem agendamento** nesta fase — fica pro roadmap futuro.

---

## 1. Posicionamento do produto

**O que é:** uma página de link na bio que, em vez de listar produtos, entende o visitante em segundos e mostra só o que faz sentido pra ele — com motivo e caminho de compra direto.

**O que muda em relação ao modelo original:** o Linkcommerce expõe o mecanismo ("pergunta 1 de 3", barra de progresso). No seu produto, a experiência é mais fluida e menos "formulário" — o visitante tem a sensação de estar sendo entendido, não de estar preenchendo um questionário. Isso é UX, não é só copy: veja a seção 3.

---

## 2. Funcionalidades (mesmo escopo do original, com os ajustes pedidos)

| Módulo | Descrição |
|---|---|
| **Bio / Vitrine editável** | Página com blocos arrastáveis (texto, produto, link, imagem, vídeo, destaque), tema e cores customizáveis, subdomínio próprio (ex: `seunome.produto.app`) |
| **Concierge com IA** | Fluxo curto de captação de intenção (ver seção 3) que cruza respostas com o catálogo cadastrado e entrega 1 recomendação com motivo + CTA de compra ou redirecionamento |
| **Catálogo** | Cadastro de produtos/serviços/mentorias/conteúdos com preço, nível, objetivo, momento e dor que resolve — mesma lógica do original |
| **Dashboard unificada** | Substitui o "CRM" por um painel único (detalhado na seção 4) com leads capturados + analytics + insights, sem exigir que o usuário navegue entre telas diferentes |
| **Captura de contato** | WhatsApp e e-mail capturados no fluxo do concierge, antes ou depois da recomendação (configurável) |
| ~~Agendamento~~ | Fora do escopo agora — deixar preparado no banco de dados/arquitetura pra plugar depois sem retrabalho |

---

## 3. Como funciona o mecanismo "invisível"

A ideia central do original (captura → triagem → decisão) continua, mas a apresentação muda:

**Modelo original (explícito):**
> "Pergunta 1 de 3" + barra de progresso + 4 alternativas em botões — fica claro que é um questionário.

**Modelo proposto (implícito):**
- Sem numeração de pergunta, sem "de 3". A primeira tela já parece o início de uma recomendação, não de um formulário.
- Linguagem de continuidade, não de etapa: em vez de "Pergunta 2 de 3", algo como "Entendi. E hoje, o que mais pesa pra você?" — like uma conversa.
- Transição para a recomendação sem tela de "carregando resultado" burocrática — o produto aparece como se fosse a conclusão natural da conversa, não a "resposta de um sistema".
- Micro-copy no resultado reforça personalização: "Baseado no que você me disse, isso aqui é pra você" + motivo em 1 frase + botão de compra/direcionamento.

Tecnicamente o back-end continua fazendo exatamente o que o Linkcommerce faz (captura respostas → cruza com catálogo → aplica regra/IA → retorna 1 item). A diferença é 100% de front-end/UX e microcopy — o que é bom, porque simplifica a implementação: vocês não precisam reinventar a lógica de matching, só a apresentação dela.

---

## 4. Dashboard unificada (substitui o CRM)

Uma tela só, com 3 blocos visíveis sem precisar trocar de menu:

**Bloco 1 — Leads capturados**
- Lista de contatos (nome, WhatsApp, e-mail, data/hora, produto recomendado que recebeu)
- Filtro por produto recomendado, por período, por status (novo / contatado / convertido)
- Exportação em CSV
- Ação rápida: abrir conversa no WhatsApp direto da linha do lead

**Bloco 2 — Analytics**
- Cliques na bio (total e por bloco/produto)
- Taxa de conclusão do concierge (quantos começam vs. quantos terminam)
- Taxa de conversão (recomendação → clique no CTA de compra)
- Produto mais recomendado / mais convertido

**Bloco 3 — Insights do público**
- Distribuição de respostas do concierge (ex: "70% estão no nível iniciante", "faixa de preço mais procurada: até R$150")
- Tendência ao longo do tempo (essa semana vs. semana passada)
- Sugestão automática simples (ex: "Produto X foi recomendado 40 vezes mas convertido só 2 — vale revisar preço ou descrição")

Isso resolve o "CRM" pedido sem criar uma ferramenta de pipeline de vendas separada — é leitura, não gestão de funil.

---

## 5. Estrutura de planos e precificação

Seguindo sua instrução (Starter com entrada promocional e depois mensalidade fixa, demais planos escalando a partir disso):

| Plano | Preço 1º mês | Preço a partir do 2º mês | Posicionamento |
|---|---|---|---|
| **Starter** | R$29,90 | **R$67/mês** | Bio + vitrine, catálogo (limite ex: até 10 itens), concierge com IA, dashboard básica (leads + analytics essencial) |
| **Pro** | — | **R$97/mês** | Tudo do Starter + catálogo ilimitado, insights avançados de público, exportação de leads, domínio customizado |
| **Elite** | — | **R$147/mês** | Tudo do Pro + múltiplos concierges (funis diferentes por campanha/produto), integrações (webhook/Zapier/n8n, WhatsApp API oficial), suporte prioritário |

**Lógica de precificação usada:**
- Entrada baixa (R$29,90) no Starter reduz a fricção de decisão — é o "teste sem risco" que substitui/complementa a garantia de 7 dias.
- Salto Starter → Pro (+R$30) e Pro → Elite (+R$50) segue a mesma progressão do modelo original (que ia de R$97 a R$147 a R$197, saltos de +R$50), só recalibrado a partir da nova base.
- Se quiser oferecer anual com desconto, o padrão do mercado (e do próprio Linkcommerce) é ~15-17% off: Starter R$56/mês, Pro R$81/mês, Elite R$122/mês no anual.
- Vale manter a garantia incondicional de 7 dias mesmo com a entrada barata — ela remove a última objeção de quem já pagou pouco pra testar.

---

## 6. O que fica de fora por enquanto (mas não precisa fechar a porta)

- **Agendamento**: não desenvolver agora, mas ao desenhar o banco de dados do catálogo, já deixar campo de "duração" e "tipo: produto/serviço" preparado — evita retrabalho quando for plugar depois.
- **CRM completo com funil**: a dashboard unificada resolve a fase inicial; se o produto crescer, dá pra evoluir pra um CRM de verdade sem quebrar o que já existe, porque os dados (leads, timestamps, produto associado) já estarão estruturados.

---

## 7. Próximos passos sugeridos

1. Definir nome e identidade da marca (isso muda toda a copy e o domínio)
2. Especificar tecnicamente o motor de recomendação (regras fixas no início ou IA generativa desde o dia 1?)
3. Desenhar o fluxo do concierge tela a tela (posso montar o wireframe/protótipo se quiser)
4. Validar a precificação com 5-10 pessoas do público-alvo antes de travar

Posso detalhar qualquer um desses pontos a fundo — por exemplo, montar o protótipo do fluxo do concierge, ou a especificação técnica do motor de recomendação (regras vs. IA).
