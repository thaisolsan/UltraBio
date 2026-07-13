import { FileText, MessageSquare, TrendingUp, Zap } from "lucide-react"

const STEPS = [
  {
    number: "01",
    label: "CADASTRO",
    title: "Você cadastra",
    description:
      "Produtos, serviços, mentorias e conteúdos. Cada um com preço, nível, objetivo, momento e a dor que resolve.",
    icon: FileText,
  },
  {
    number: "02",
    label: "EXPERIÊNCIA",
    title: "O cliente responde",
    description:
      "De 3 a 5 perguntas rápidas, fluidas e sem fricção. O coração do sistema.",
    icon: MessageSquare,
  },
  {
    number: "03",
    label: "INTELIGÊNCIA",
    title: "A IA cruza tudo e recomenda",
    description:
      "Nossa inteligência analisa as respostas, atravessa seu portfólio e revela o produto exato. Com motivo, e CTA direto.",
    icon: Zap,
    badge: "IA ATIVA",
  },
  {
    number: "04",
    label: "DECISÃO",
    title: "Você decide melhor",
    description:
      "Setenta por cento querem algo até R$150. Demanda alta por X. Insights automáticos viram estratégia.",
    icon: TrendingUp,
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how" className="bg-surface-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            COMO FUNCIONA
          </h2>
          <p className="mt-4 text-lg font-semibold text-ink-secondary">
            Quatro blocos. Uma máquina de conversão.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border-2 border-border-subtle bg-white p-6 transition-colors duration-200 hover:border-neon"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-bold text-neon">
                  {step.number}
                </span>
                <step.icon className="h-6 w-6 text-neon" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-secondary">
                {step.label}
              </p>
              {step.badge && (
                <span className="mt-2 inline-block rounded-full bg-neon px-2 py-0.5 text-[10px] font-bold uppercase text-ink">
                  {step.badge}
                </span>
              )}
              <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
