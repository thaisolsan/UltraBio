const TESTIMONIALS = [
  {
    name: "Camila Rocha",
    role: "Advogada trabalhista",
    quote:
      "O concierge já filtra se é urgente ou planejamento antes de eu conversar. Chego na conversa sabendo o que oferecer.",
  },
  {
    name: "Mariana Alves",
    role: "Nutricionista",
    quote:
      "Os leads chegam com objetivo e restrição alimentar já preenchidos. Economizo a primeira ligação inteira.",
  },
  {
    name: "Bruno Castro",
    role: "Criador de conteúdo",
    quote:
      "Minha bio parava de converter porque tinha produto demais. Agora a IA mostra só o que faz sentido pra cada pessoa.",
  },
  {
    name: "Fernanda Dias",
    role: "Mentora de negócios digitais",
    quote:
      "O dashboard unificada me poupa de abrir três telas diferentes só pra saber o que tá funcionando.",
  },
  {
    name: "Rafael Souza",
    role: "Designer freelancer",
    quote:
      "O catálogo já veio com os campos certos pra design — tipo de projeto, prazo. Não precisei configurar nada.",
  },
  {
    name: "Juliana Prado",
    role: "Personal trainer",
    quote:
      "Setup em minutos e a bio já estava vendendo no mesmo dia. Fácil até pra quem não entende de tecnologia.",
  },
  {
    name: "Diego Martins",
    role: "Terapeuta",
    quote:
      "A experiência não parece um formulário — parece uma triagem de verdade. Meus pacientes elogiam isso.",
  },
  {
    name: "Patrícia Nunes",
    role: "Fotógrafa de eventos",
    quote:
      "Consigo ver quais pacotes são mais procurados direto nos insights, sem precisar analisar planilha nenhuma.",
  },
  {
    name: "Lucas Ferreira",
    role: "Consultor de marketing",
    quote:
      "Migrei do link com vinte botões pra isso e a taxa de clique no CTA de compra praticamente dobrou.",
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

export default function TestimonialsGrid() {
  return (
    <section className="bg-neutral-50 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Quem já conduz decisões em vez de mostrar opções
          </h2>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="mb-4 break-inside-avoid rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <p className="text-sm text-neutral-600">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                  {initials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900">{t.name}</p>
                  <p className="text-xs text-neutral-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
