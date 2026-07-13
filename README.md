# UltraBio

Link na bio com IA para criadores e negócios brasileiros: bio pública com
catálogo de produtos/serviços, concierge com IA que qualifica leads, painel
do assinante e uma dashboard interna (super admin) com tracking completo do
site, funil de aquisição e gestão de assinaturas.

## Stack

- React 19 + Vite + TypeScript + Tailwind CSS 4
- [wouter](https://github.com/molefrog/wouter) para roteamento client-side
- [Supabase](https://supabase.com) (Postgres + Auth + Row Level Security) como backend — sem servidor próprio
- framer-motion, lucide-react

## Rodando localmente

```bash
npm install
cp .env.example .env   # preencher com as chaves do seu projeto Supabase
npm run dev
```

Scripts disponíveis:

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — type-check (`tsc -b`) + build de produção
- `npm run lint` — oxlint
- `npm run preview` — serve o build de produção localmente

## Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública (anon/publishable) do Supabase — segura para expor no client |

Nunca use a `service_role key` no frontend — todo o acesso do client é
mediado por Row Level Security e por RPCs `SECURITY DEFINER` com validação
própria.

## Rotas principais

| Rota | Quem acessa |
| --- | --- |
| `/` | Landing page |
| `/cadastro`, `/checkout` | Funil de assinatura |
| `/login` | Login do assinante |
| `/painel` | Painel do assinante (protegido) |
| `/bio/:subdominio` | Bio pública do assinante |
| `/loginadmin` | Login exclusivo do super admin da UltraBio |
| `/admin` | Dashboard interna (métricas, funil, tracking, gestão de assinantes) |

## Deploy

Projeto configurado para deploy estático na [Vercel](https://vercel.com) via
GitHub (build `npm run build`, saída em `dist/`, com rewrite de SPA em
`vercel.json`). Configure as duas variáveis de ambiente acima no projeto da
Vercel antes do primeiro deploy.
