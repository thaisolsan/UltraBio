# Estrutura de Nichos — Catálogo e Concierge Adaptáveis

## 1. A ideia central

No onboarding (Bloco B), logo depois do usuário escolher o subdomínio, entra um passo novo: **"Qual é a sua área?"**. Essa escolha carrega um *template de nicho* que pré-configura duas coisas:

1. **Quais campos aparecem no cadastro de produto/serviço** (o catálogo)
2. **Quais perguntas o concierge faz** por padrão

O usuário pode editar tudo depois — o template é ponto de partida, não camisa de força.

---

## 2. Exemplo de templates por nicho

| Nicho | Campos extras no catálogo | Perguntas padrão do concierge |
|---|---|---|
| **Advocacia** | Área do direito (trabalhista, civil, criminal, família...), tipo de atendimento (consulta, ação, assessoria contínua) | "Qual é a sua situação hoje?" · "É algo urgente ou é planejamento?" · "Você já tem processo aberto?" |
| **Nutrição** | Objetivo do plano (emagrecimento, ganho de massa, saúde geral, performance), duração do acompanhamento | "Qual seu objetivo principal?" · "Já fez acompanhamento nutricional antes?" · "Tem alguma restrição alimentar?" |
| **Influencer / Criador de conteúdo** | Tipo de oferta (curso, mentoria, e-book, comunidade, consultoria), nível do público-alvo | "Onde você está na sua jornada de conteúdo hoje?" · "Qual seu maior desafio agora?" |
| **Empreendedorismo digital** | Tipo de oferta (curso, mentoria, serviço, ferramenta), estágio do negócio | "Como você está no seu negócio hoje?" · "O que mais trava seu crescimento agora?" |
| **Design** | Tipo de projeto (identidade visual, UI/UX, social media, embalagem), prazo desejado | "Que tipo de projeto você precisa?" · "Já tem uma marca definida ou está começando do zero?" |
| **Genérico / Outro** | Nível, objetivo, dor que resolve (campos do MVP original) | "Como você está hoje em relação a isso?" · "O que você mais busca agora?" |

Cada linha nova de nicho é praticamente "copiar o padrão e trocar as perguntas" — é isso que torna o sistema escalável sem reescrever código a cada nicho novo.

---

## 3. Como isso fica no banco de dados

A parte técnica que viabiliza isso: o catálogo não pode ter colunas fixas (senão cada nicho exigiria alterar a tabela). Ele precisa de um campo flexível.

```
niches (templates de nicho)
  id, nome, slug,
  campos_catalogo_extra (json — define quais campos aparecem no formulário),
  perguntas_padrao (json — perguntas + alternativas do concierge),
  criado_em

accounts (tenants)
  id, nome_negocio, subdominio, niche_id, plano, status_assinatura, ...

catalog_items
  id, account_id, nome, preco, nivel, objetivo, dor_que_resolve,
  atributos_extra (json — guarda os campos específicos do nicho, ex: {"area_direito": "trabalhista"}),
  ativo

concierge_flows
  id, account_id, niche_id_origem, perguntas (json), regras_de_recomendacao (json)
```

- `campos_catalogo_extra` no template diz **quais** campos extras existem para aquele nicho (ex: "área do direito" é um select com opções fixas).
- `atributos_extra` em cada produto guarda o **valor** que o usuário preencheu pra aquele campo.
- Isso significa que o formulário de cadastro de produto é **renderizado dinamicamente**: ele lê o template do nicho da conta e monta os campos na tela — não é uma tela fixa por nicho, é uma tela que se adapta.

---

## 4. Fluxo no onboarding (ajuste no Bloco B)

1. Cadastro + pagamento (igual já especificado)
2. Escolha do subdomínio
3. **Novo passo: "Qual é a sua área?"** — lista com os nichos + opção "Outro"
4. Sistema carrega o template: pré-preenche as perguntas do concierge e define os campos do formulário de catálogo
5. Cadastro do primeiro produto/serviço (já usando o formulário adaptado ao nicho)
6. Tela final: "sua bio está no ar"

Se o usuário escolher **"Outro"**, cai no template genérico (nível/objetivo/dor) — isso garante que ninguém trava por falta de nicho específico, mesmo que o produto ainda não tenha esse nicho mapeado.

---

## 5. O que isso muda no Painel Admin (Bloco E)

Pra você conseguir adicionar nichos novos **sem precisar mexer em código toda vez**, vale incluir no painel administrativo uma tela de:

**Gestão de templates de nicho**
- Criar/editar nicho (nome, campos extras do catálogo, perguntas padrão do concierge)
- Ativar/desativar nicho disponível no onboarding
- Ver quantas contas usam cada nicho (isso também vira insight de mercado: qual nicho está crescendo mais na base)

Isso transforma "adicionar nicho novo" de uma tarefa de desenvolvimento em uma tarefa de configuração — importante pra escalar sem depender de você programar cada vez que aparecer um nicho novo (ex: personal trainer, terapeuta, fotógrafo).

---

## 6. Ordem de construção sugerida (encaixa na Fase 3 da spec técnica anterior)

1. Criar a tabela `niches` com 5-6 templates iniciais (os nichos que você já sabe que vai atender primeiro)
2. Construir o formulário de catálogo como **componente dinâmico**, que lê `campos_catalogo_extra` do nicho da conta
3. Construir o editor de perguntas do concierge pré-carregando `perguntas_padrao` do nicho, mas com botão de "editar"
4. Construir a tela de gestão de templates no painel admin (pode vir depois, no fim da Fase 5)

Isso mantém a lógica: menos nichos hardcoded, mais nichos configuráveis — o que é justamente o que permite escalar pra dezenas de segmentos diferentes sem multiplicar o código.
