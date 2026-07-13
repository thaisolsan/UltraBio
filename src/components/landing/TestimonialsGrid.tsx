import { useState } from "react"
import { cn } from "@/lib/utils"

interface Testimonial {
  name: string
  role: string
  quote: string
}

const COLUMN_1: Testimonial[] = [
  {
    name: "Camila Rocha",
    role: "Advogada trabalhista",
    quote:
      "O concierge já filtra se é urgente ou planejamento antes de eu conversar. Chego sabendo o que oferecer.",
  },
  {
    name: "Bruno Castro",
    role: "Criador de conteúdo",
    quote:
      "Minha bio parava de converter porque tinha produto demais. Agora a IA mostra só o que faz sentido pra cada pessoa.",
  },
  {
    name: "Diego Martins",
    role: "Terapeuta",
    quote:
      "A experiência não parece um formulário — parece uma triagem de verdade. Meus pacientes elogiam isso.",
  },
  {
    name: "Lucas Ferreira",
    role: "Consultor de marketing",
    quote:
      "Migrei do link com vinte botões pra isso e a taxa de clique no CTA de compra praticamente dobrou.",
  },
]

const COLUMN_2: Testimonial[] = [
  {
    name: "Mariana Alves",
    role: "Nutricionista",
    quote:
      "Os leads chegam com objetivo e restrição alimentar já preenchidos. Economizo a primeira ligação inteira.",
  },
  {
    name: "Rafael Souza",
    role: "Streamer",
    quote:
      "Coloquei na bio da live e a IA já separa quem quer coaching de quem só quer o pack de emotes. Zero confusão no chat.",
  },
  {
    name: "Juliana Prado",
    role: "Personal trainer",
    quote:
      "Setup em minutos e a bio já estava vendendo no mesmo dia. Fácil até pra quem não entende de tecnologia.",
  },
  {
    name: "Patrícia Nunes",
    role: "Fotógrafa de eventos",
    quote:
      "Consigo ver quais pacotes são mais procurados direto nos insights, sem precisar analisar planilha nenhuma.",
  },
]

const COLUMN_3: Testimonial[] = [
  {
    name: "Fernanda Dias",
    role: "Mentora de negócios digitais",
    quote:
      "A dashboard unificada me poupa de abrir três telas diferentes só pra saber o que tá funcionando.",
  },
  {
    name: "Rafael Torres",
    role: "Influencer fitness",
    quote:
      "Minha audiência responde 3 perguntas e já cai direto no plano certo. Converte muito mais que link na bio comum.",
  },
  {
    name: "Rafael Souza",
    role: "Designer freelancer",
    quote:
      "O catálogo já veio com os campos certos pra design — tipo de projeto, prazo. Não precisei configurar nada.",
  },
  {
    name: "Aline Costa",
    role: "Streamer e produtora de conteúdo",
    quote:
      "Uso pra separar quem quer edição de vídeo de quem quer mentoria de canal. A IA nunca recomenda a coisa errada.",
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="mb-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition-colors hover:border-pink-500/50">
      <p className="text-sm text-neutral-300">"{testimonial.quote}"</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="bg-instagram-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white">
          {initials(testimonial.name)}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{testimonial.name}</p>
          <p className="text-xs text-neutral-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

function MarqueeColumn({
  testimonials,
  reverse = false,
  durationClass,
}: {
  testimonials: Testimonial[]
  reverse?: boolean
  durationClass: string
}) {
  const [hovered, setHovered] = useState(false)
  const [locked, setLocked] = useState(false)
  const paused = hovered || locked

  return (
    <div
      className="group relative h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setLocked((v) => !v)}
    >
      <div
        className={cn(
          "flex flex-col [--gap:1rem]",
          reverse ? "animate-marquee-vertical-reverse" : "animate-marquee-vertical",
          durationClass
        )}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {[0, 1].map((dupe) => (
          <div key={dupe} aria-hidden={dupe === 1}>
            {testimonials.map((t, i) => (
              <TestimonialCard key={`${dupe}-${i}`} testimonial={t} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TestimonialsGrid() {
  return (
    <section className="bg-neutral-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Quem já conduz decisões em vez de mostrar opções
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Advogados, nutricionistas, criadores de conteúdo e streamers usando
            o mesmo concierge, cada um no seu nicho.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <MarqueeColumn testimonials={COLUMN_1} durationClass="[animation-duration:38s]" />
          <MarqueeColumn
            testimonials={COLUMN_2}
            reverse
            durationClass="[animation-duration:32s]"
          />
          <MarqueeColumn testimonials={COLUMN_3} durationClass="[animation-duration:44s]" />
        </div>
      </div>
    </section>
  )
}
