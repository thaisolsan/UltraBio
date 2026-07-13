import {
  Briefcase,
  Palette,
  Rocket,
  Salad,
  Sparkles,
  Users,
} from "lucide-react"

const NICHES = [
  {
    icon: Briefcase,
    name: "Advocacia",
    example: "\"É algo urgente ou é planejamento?\"",
  },
  {
    icon: Salad,
    name: "Nutrição",
    example: "\"Qual seu objetivo principal?\"",
  },
  {
    icon: Sparkles,
    name: "Criador de Conteúdo",
    example: "\"Onde você está na sua jornada hoje?\"",
  },
  {
    icon: Rocket,
    name: "Empreendedorismo Digital",
    example: "\"O que mais trava seu crescimento agora?\"",
  },
  {
    icon: Palette,
    name: "Design",
    example: "\"Já tem uma marca definida ou está começando do zero?\"",
  },
  {
    icon: Users,
    name: "Outro nicho",
    example: "Template genérico — nível, objetivo e dor que resolve",
  },
]

export default function Niches() {
  return (
    <section id="niches" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Sua área já vem pré-configurada
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Escolha seu nicho no cadastro e o catálogo e as perguntas do
            concierge já chegam prontos — você só ajusta o que quiser.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {NICHES.map((niche) => (
            <div
              key={niche.name}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600/10">
                <niche.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mt-4 font-medium text-neutral-900">
                {niche.name}
              </h3>
              <p className="mt-2 text-sm text-neutral-500">{niche.example}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
