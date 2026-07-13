# Prompt Completo: Clone LinkCommerce - Landing Page SaaS

## VISÃO GERAL DO PROJETO

Criar uma landing page moderna e responsiva para o LinkCommerce, um SaaS que oferece um "link na bio" inteligente com IA que entende o cliente e recomenda o produto certo. A página deve ser implementada em React 19 + Tailwind CSS 4 + shadcn/ui, com design minimalista, paleta de cores verde neon (#00FF00) com preto, e componentes interativos.

---

## PALETA DE CORES

- **Cor Primária (Neon Green)**: #00FF00
- **Cor Secundária (Preto)**: #000000
- **Fundo Principal**: #FFFFFF (Branco)
- **Texto Principal**: #000000 (Preto)
- **Texto Secundário**: #666666 (Cinza)
- **Fundo Secundário**: #F5F5F5 (Cinza Claro)
- **Bordas**: #E0E0E0 (Cinza Claro)
- **Destaque de Erro**: #FF4444 (Vermelho)

---

## TIPOGRAFIA

- **Headlines (H1, H2, H3)**: Poppins, peso 700-900, bold/black
- **Body Text**: Inter, peso 400-600, regular/semibold
- **Subtítulos**: Inter, peso 400, regular, cor #666666
- **Importar Google Fonts**: 
  ```
  https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap
  ```

---

## ESTRUTURA DE COMPONENTES

### 1. HEADER (Navegação Fixa)
- **Layout**: Barra horizontal fixa no topo com z-index 50
- **Logo**: Ícone LinkCommerce (verde neon) + texto "linkcommerce" (oculto em mobile)
- **Menu Desktop**: Links para "Por que", "Como funciona", "Planos"
- **Botões Desktop**: "Entrar" (ghost) + "Começar" (preto com texto branco)
- **Menu Mobile**: Hamburger menu que abre drawer com navegação e botões
- **Estilo**: Fundo branco, borda inferior cinza claro, sem sombra
- **Responsividade**: Menu desktop oculto em <768px, hamburger visível em mobile

### 2. HERO SECTION
- **Subtítulo**: "Um projeto LVTECH" (pequeno, cinza, uppercase)
- **Headline Principal**: "O link na bio que **entende seu cliente** e recomenda o produto certo."
  - Usar itálico para "entende seu cliente"
  - Tamanho: 5xl-7xl dependendo do breakpoint
  - Peso: 900 (black)
- **Descrição**: Texto explicativo sobre o problema (vinte botões vs. recomendação certeira)
- **CTAs Duais**:
  - Botão 1: "Quero vender no automático" (preto, texto branco, com ícone arrow-right)
  - Botão 2: "Ver demonstração" (branco, borda preta 2px, com ícone arrow-right)
- **Padding**: pt-32 pb-16 (considerando header fixo)
- **Alinhamento**: Texto centralizado
- **Max-width**: 4xl (64rem)

### 3. DEVELOPER SECTION
- **Título**: "DESENVOLVIDO POR QUEM SABE CRIAR CONTEÚDO E SABE VENDER"
- **Card Central**: Branco com borda cinza, padding 12
- **Avatar**: Círculo 24x24 com gradiente verde neon, iniciais "LV" em preto
- **Nome**: "Letícia Vaz Tech" (3xl, bold)
- **Métricas Grid** (3 colunas):
  - "R$ 0 MI" / "GERADOS"
  - "+0 MI" / "IMPACTOS"
  - "+0" / "CLIENTES"
- **Estilo de Métricas**: Texto grande (3xl) em verde neon, labels pequenos em cinza

### 4. WHY SECTION (O PROBLEMA)
- **Título**: "O PROBLEMA" (4xl-5xl, bold)
- **Subtítulo**: "Mostrar tudo é o mesmo que não mostrar nada."
- **Descrição**: Explicação sobre o problema de muitas opções
- **Comparação Antes/Depois** (2 colunas):
  - **ANTES (Esquerda)**:
    - Fundo: #FFE5E5 (vermelho claro)
    - Borda: 2px #FF9999 (vermelho)
    - Ícone: XCircle (vermelho)
    - 5 pontos de bullet com ✗
  - **DEPOIS (Direita)**:
    - Fundo: #E5FFE5 (verde claro)
    - Borda: 2px verde neon
    - Ícone: CheckCircle2 (verde neon)
    - 5 pontos de bullet com ✓
- **Mensagem Final**: "Você para de mostrar opções e começa a **conduzir decisões**."
  - "conduzir decisões" em verde neon

### 5. HOW IT WORKS SECTION (Como Funciona)
- **Título**: "COMO FUNCIONA" (4xl-5xl, bold)
- **Subtítulo**: "Quatro blocos. Uma máquina de conversão."
- **4 Cards em Grid** (1 coluna mobile, 2 tablet, 4 desktop):
  - **01 · CADASTRO**:
    - Descrição: "Você cadastra"
    - Detalhes: "Produtos, serviços, mentorias e conteúdos. Cada um com preço, nível, objetivo, momento e a dor que resolve."
    - Ícone: FileText (verde neon)
  - **02 · EXPERIÊNCIA**:
    - Descrição: "O cliente responde"
    - Detalhes: "De 3 a 5 perguntas rápidas, fluidas e sem fricção. O coração do sistema."
    - Ícone: MessageSquare (verde neon)
  - **03 · INTELIGÊNCIA** (com badge "IA ATIVA"):
    - Descrição: "A IA cruza tudo e recomenda"
    - Detalhes: "Nossa inteligência analisa as respostas, atravessa seu portfólio e revela o produto exato. Com motivo, e CTA direto."
    - Ícone: Zap (verde neon)
    - Badge: Fundo verde neon, texto preto, pequeno, uppercase
  - **04 · DECISÃO**:
    - Descrição: "Você decide melhor"
    - Detalhes: "Setenta por cento querem algo até R$150. Demanda alta por X. Insights automáticos viram estratégia."
    - Ícone: TrendingUp (verde neon)
- **Card Style**: Borda cinza 2px, hover muda para borda verde neon, transition suave
- **Números**: 4xl, bold, verde neon

### 6. DEMO SECTION (Bio Real, Ao Vivo)
- **Título**: "BIO REAL, AO VIVO" (4xl-5xl, bold)
- **Subtítulo**: "Veja uma bio rodando de verdade."
- **Container Demo**:
  - Borda: 2px cinza
  - Header: Texto descritivo + ícone maximize (maximize2)
  - Conteúdo: Aspect ratio 16:9, fundo gradiente verde claro para azul claro
  - Placeholder: Avatar "LV", nome "Letícia Vaz", texto "Bio de demonstração interativa"
- **CTAs Duais**:
  - "Abrir a bio em tela cheia" (outline, borda preta)
  - "Criar a minha agora" (preto, texto branco)

### 7. RESULTS SECTION (Resultado Real)
- **3 Cards em Grid**:
  - **Setup em 2 min**: Ícone Zap, descrição "Configure sua bio em apenas 2 minutos"
  - **Performance A no PageSpeed**: Ícone Gauge, descrição "Carregamento ultra-rápido e otimizado"
  - **Edição ao vivo**: Ícone Edit3, descrição "Faça alterações em tempo real"
- **CTA**: "ABRIR BIO COMPLETA" (outline, borda preta)
- **Background**: Gradiente white to gray-50

### 8. AI SECTION (IA Proprietária)
- **Título**: "⚡ IA PROPRIETÁRIA" (com ícone Zap verde neon)
- **Subtítulo**: "Captura, tria e recomenda. Em segundos."
- **Descrição**: Explicação sobre a IA não genérica
- **3 Cards em Fluxo**:
  - **CAPTURA**: Ícone 📝, "Coleta as respostas do cliente"
  - **TRIAGEM**: Ícone 🔍, "Analisa e entende o contexto"
  - **DECISÃO**: Ícone ✨, "Recomenda o produto perfeito"
- **Cards Style**: Fundo gradiente green-50 to white, borda 2px verde neon
- **Setas**: ArrowRight entre os cards (oculto em mobile)
- **CTA**: "Montar o meu concierge" (preto, texto branco)

### 9. PRICING SECTION (Planos)
- **Título**: "PLANOS" (4xl-5xl, bold)
- **Subtítulo**: "Um investimento no seu tempo e faturamento."
- **Descrição**: "Comece simples e suba de plano conforme vende mais..."
- **3 Cards de Preço**:
  
  **STARTER**:
  - Preço: R$97/mês
  - Subtítulo: "Sua presença pronta pra vender."
  - Preço Diário: "≈ R$3,23/dia · ou R$81/mês no anual"
  - Features:
    - ✓ Bio profissional + vitrine de produtos
    - ✓ Captura de contato no WhatsApp
    - ✓ Setup guiado em minutos
    - ✓ Concierge com IA
    - ✓ Analytics de conversão
    - ✓ Agendamento
  - CTA: "Começar com Starter"
  - Estilo: Borda cinza, sem destaque
  
  **PRO** (MAIS ESCOLHIDO):
  - Preço: R$147/mês
  - Subtítulo: "A IA que vende por você, 24h por dia."
  - Preço Diário: "≈ R$4,90/dia · ou R$123/mês no anual"
  - Features:
    - ✓ Tudo do Starter
    - ✓ Concierge com IA: conversa e indica o produto
    - ✓ CRM de leads + notificação na hora
    - ✓ Analytics de cliques e conversão
    - ✓ Agendamento
  - CTA: "Começar com Pro"
  - Estilo: Borda verde neon 2px, fundo gradiente green-50, scale-105 (maior), shadow-lg
  - Badge: "MAIS ESCOLHIDO" (fundo verde neon, texto preto)
  
  **ELITE**:
  - Preço: R$197/mês
  - Subtítulo: "Seu negócio rodando no automático."
  - Preço Diário: "≈ R$6,57/dia · ou R$164/mês no anual"
  - Features:
    - ✓ Tudo do Pro
    - ✓ Agenda + sincronização de calendário
    - ✓ IA turbinada (limites ampliados)
    - ✓ Insights avançados + suporte prioritário
  - CTA: "Começar com Elite"
  - Estilo: Borda cinza, sem destaque
  
- **Card Layout**: 3 colunas desktop, 1 coluna mobile, gap 8
- **Feature Icons**: Check (verde neon)

### 10. GUARANTEE SECTION (Garantia Risco Zero)
- **Box Principal**:
  - Borda: 4px verde neon
  - Fundo: Branco
  - Texto Central: "7 dias" (6xl, bold, verde neon)
  - Título: "GARANTIA RISCO ZERO" (4xl, bold)
  - Descrição: "Garantia incondicional de 7 dias. Assine, monte sua bio e teste tudo. Se em até 7 dias você sentir que não é pra você, devolvemos 100% do valor — sem perguntas, sem burocracia."
- **Trust Features Grid** (2 colunas):
  - RotateCcw: "Garantia incondicional de 7 dias"
  - CreditCard: "Pagamento seguro via Stripe"
  - Shield: "Cancele quando quiser"
  - MessageCircle: "Suporte no WhatsApp"
- **Background**: Gradiente green-50 to white

### 11. FOOTER
- **Fundo**: Preto (#000000)
- **Texto**: Branco
- **CTA Principal**:
  - Título: "Pronta para começar?"
  - Descrição: "Sua vitrine inteligente pronta em 2 minutos. Assine agora e venda no automático."
  - Botão: "Criar conta e começar" (verde neon, texto preto, com ícone arrow-right)
- **3 Colunas de Links**:
  - **Coluna 1**: LinkCommerce + descrição
  - **Coluna 2**: Recursos (Como funciona, Planos, Por que LinkCommerce)
  - **Coluna 3**: Contato (Email, WhatsApp)
- **Bottom Bar**: Copyright + garantia de 7 dias
- **Links**: Hover muda para verde neon

---

## FUNCIONALIDADES INTERATIVAS

### Header
- Menu mobile com hamburger que abre/fecha drawer
- Links de navegação com smooth scroll para seções (#why, #how, #pricing)
- Botões com hover effects (opacity, color change)

### Pricing Cards
- Card "Pro" destacado com scale-105 e shadow
- Hover effects em todos os cards (border color change)
- Botões com hover (background color change)

### Buttons
- Todos os botões têm hover effects suaves
- Transições de 150-200ms
- Ícones com arrow-right onde apropriado

### Demo Section
- Calendário interativo (visual apenas, não funcional)
- Seleção de dia, horário e serviço com estado visual

---

## RESPONSIVIDADE

### Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

### Ajustes por Breakpoint
- **Header**: Menu desktop oculto em <768px, hamburger visível
- **Hero**: Texto 5xl mobile, 6xl tablet, 7xl desktop
- **Grids**: 1 coluna mobile, 2 colunas tablet, 3-4 colunas desktop
- **Padding**: 1rem mobile, 1.5rem tablet, 2rem desktop
- **Buttons**: Stack vertical em mobile, horizontal em desktop

---

## STACK TÉCNICO

- **Framework**: React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Routing**: wouter (client-side)
- **Animations**: CSS transitions (Tailwind)
- **Typography**: Google Fonts (Poppins, Inter)

---

## ESTRUTURA DE ARQUIVOS

```
client/src/
├── components/
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── DeveloperSection.tsx
│   ├── WhySection.tsx
│   ├── HowItWorksSection.tsx
│   ├── DemoSection.tsx
│   ├── ResultsSection.tsx
│   ├── AISection.tsx
│   ├── PricingSection.tsx
│   ├── GuaranteeSection.tsx
│   └── Footer.tsx
├── pages/
│   ├── Home.tsx
│   └── NotFound.tsx
├── App.tsx
├── main.tsx
└── index.css
```

---

## INSTRUÇÕES DE IMPLEMENTAÇÃO

1. **Setup Inicial**:
   - Criar projeto React com Vite
   - Instalar Tailwind CSS 4
   - Instalar shadcn/ui
   - Instalar lucide-react

2. **Configurar Tipografia**:
   - Adicionar Google Fonts no `client/index.html`
   - Definir Poppins para headlines em `index.css`
   - Definir Inter para body text em `index.css`

3. **Configurar Cores**:
   - Definir CSS variables em `:root` do `index.css`
   - Usar cores no formato hex (#00FF00, #000000, etc.)

4. **Criar Componentes**:
   - Cada seção é um componente separado
   - Importar em `pages/Home.tsx`
   - Usar shadcn/ui Button component para todos os CTAs

5. **Responsividade**:
   - Usar Tailwind breakpoints (sm, md, lg)
   - Testar em mobile, tablet e desktop
   - Usar `hidden` e `flex` para mostrar/ocultar elementos

6. **Animações**:
   - Usar Tailwind transitions para hover effects
   - Duração padrão: 150-200ms
   - Easing: ease-out

---

## CONTEÚDO TEXTUAL COMPLETO

### Header
- Logo: "linkcommerce"
- Menu: "Por que", "Como funciona", "Planos"
- Botões: "Entrar", "Começar"

### Hero
- Subtítulo: "Um projeto LVTECH"
- Headline: "O link na bio que entende seu cliente e recomenda o produto certo."
- Descrição: "Pare de jogar vinte botões na cara de quem chega. O Linkcommerce faz 3 perguntas rápidas, entende o momento da pessoa e mostra uma recomendação certeira, com explicação e botão de compra direto."
- CTAs: "Quero vender no automático", "Ver demonstração"

### Developer
- Título: "DESENVOLVIDO POR QUEM SABE CRIAR CONTEÚDO E SABE VENDER"
- Nome: "Letícia Vaz Tech"
- Métricas: "R$ 0 MI GERADOS", "+0 MI IMPACTOS", "+0 CLIENTES"

### Why
- Título: "O PROBLEMA"
- Subtítulo: "Mostrar tudo é o mesmo que não mostrar nada."
- Descrição: "Quanto mais opções você empilha no link, mais o cliente trava. O Linkcommerce inverte isso. Ele conduz a decisão."
- Antes: "Você joga tudo no link e torce.", "Dez, quinze, vinte opções competindo ao mesmo tempo", "O cliente não sabe por onde começar", "Não entende o que é pra ele, nem o que faz sentido agora", "Ele clica, se perde, não termina, ou simplesmente sai"
- Depois: "O sistema entende o momento e conduz.", "A pessoa responde 3 perguntas rápidas", "O sistema entende o momento dela em tempo real", "Mostra 1 recomendação certa, com explicação e CTA direto", "A jornada fica guiada e a conversão aumenta"
- Conclusão: "Você para de mostrar opções e começa a conduzir decisões."

### How It Works
- Título: "COMO FUNCIONA"
- Subtítulo: "Quatro blocos. Uma máquina de conversão."
- (Veja seção ESTRUTURA DE COMPONENTES para detalhes)

### Demo
- Título: "BIO REAL, AO VIVO"
- Subtítulo: "Veja uma bio rodando de verdade."
- Descrição: "Esta é a bio da Letícia Vaz, ao vivo, servida do mesmo servidor que vai servir a sua. Toque, interaja, navegue pelos blocos. É exatamente assim que vai funcionar pra você."
- CTAs: "Abrir a bio em tela cheia", "Criar a minha agora"

### Results
- Título: "RESULTADO REAL"
- Cards: "Setup em 2 min", "Performance A no PageSpeed", "Edição ao vivo"
- CTA: "ABRIR BIO COMPLETA"

### AI
- Título: "IA PROPRIETÁRIA"
- Subtítulo: "Captura, tria e recomenda. Em segundos."
- Descrição: "Nossa IA não devolve resposta genérica. Ela lê o que cada pessoa disse, atravessa seu catálogo, cruza variáveis e entrega a recomendação certa. Com motivo. E botão de compra direto."
- CTA: "Montar o meu concierge"

### Pricing
- Título: "PLANOS"
- Subtítulo: "Um investimento no seu tempo e faturamento."
- Descrição: "Comece simples e suba de plano conforme vende mais. Cada nível inclui tudo do anterior."
- (Veja seção ESTRUTURA DE COMPONENTES para detalhes de cada plano)

### Guarantee
- Título: "GARANTIA RISCO ZERO"
- Destaque: "7 dias"
- Descrição: "Garantia incondicional de 7 dias. Assine, monte sua bio e teste tudo. Se em até 7 dias você sentir que não é pra você, devolvemos 100% do valor — sem perguntas, sem burocracia."
- Features: "Garantia incondicional de 7 dias", "Pagamento seguro via Stripe", "Cancele quando quiser", "Suporte no WhatsApp"

### Footer
- CTA: "Pronta para começar?"
- Descrição: "Sua vitrine inteligente pronta em 2 minutos. Assine agora e venda no automático."
- Botão: "Criar conta e começar"
- Seções: LinkCommerce, Recursos, Contato
- Copyright: "© 2026 LinkCommerce. Um projeto LVTECH. Todos os direitos reservados."

---

## NOTAS IMPORTANTES

1. **Sem Agenda Integrada**: Este prompt NÃO inclui a seção de Agenda com calendário funcional. Se precisar adicionar depois, será um componente separado.

2. **Design Minimalista**: Manter espaço em branco abundante, sem excesso de elementos.

3. **Contraste**: Garantir que todo texto tenha contraste suficiente contra o fundo (WCAG AA mínimo).

4. **Performance**: Usar componentes React eficientes, evitar re-renders desnecessários.

5. **Acessibilidade**: Todos os botões devem ter aria-labels, links devem ser semânticos, cores não devem ser o único indicador de informação.

6. **Animações**: Respeitar `prefers-reduced-motion` para usuários que preferem menos movimento.

---

## RESUMO VISUAL

```
┌─────────────────────────────────────┐
│         HEADER (Fixo)               │
├─────────────────────────────────────┤
│         HERO SECTION                │
├─────────────────────────────────────┤
│      DEVELOPER SECTION              │
├─────────────────────────────────────┤
│        WHY SECTION                  │
│    (Antes/Depois Comparison)        │
├─────────────────────────────────────┤
│     HOW IT WORKS SECTION            │
│    (4 Cards em Grid)                │
├─────────────────────────────────────┤
│       DEMO SECTION                  │
│    (Bio ao Vivo Preview)            │
├─────────────────────────────────────┤
│      RESULTS SECTION                │
│    (3 Benefícios)                   │
├─────────────────────────────────────┤
│       AI SECTION                    │
│  (Captura → Triagem → Decisão)      │
├─────────────────────────────────────┤
│      PRICING SECTION                │
│    (3 Planos: Starter/Pro/Elite)    │
├─────────────────────────────────────┤
│     GUARANTEE SECTION               │
│    (7 dias Risco Zero)              │
├─────────────────────────────────────┤
│         FOOTER                      │
│    (CTA Final + Links)              │
└─────────────────────────────────────┘
```

---

## COMO USAR ESTE PROMPT

1. **Para Desenvolvedores**: Compartilhe este prompt completo para que implementem o design exatamente como especificado.

2. **Para Ferramentas de IA**: Use este prompt em ChatGPT, Claude, ou outra IA para gerar código React/Tailwind automaticamente.

3. **Para Clientes**: Mostre este documento para que entendam exatamente o que será entregue.

4. **Para Referência Futura**: Mantenha este prompt como documentação do projeto.

---

**Versão**: 1.0  
**Data**: Julho 2026  
**Status**: Pronto para Implementação  
**Seções**: 11 (sem Agenda Integrada)
