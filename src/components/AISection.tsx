import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const FLOW = [
  { emoji: "📝", title: "CAPTURA", description: "Coleta as respostas do cliente" },
  { emoji: "🔍", title: "TRIAGEM", description: "Analisa e entende o contexto" },
  { emoji: "✨", title: "DECISÃO", description: "Recomenda o produto perfeito" },
]

export default function AISection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-secondary">
          <Zap className="h-4 w-4 text-neon" fill="currentColor" />
          IA Proprietária
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
          Captura, tria e recomenda. Em segundos.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink-secondary">
          Nossa IA não devolve resposta genérica. Ela lê o que cada pessoa disse,
          atravessa seu catálogo, cruza variáveis e entrega a recomendação certa. Com
          motivo. E botão de compra direto.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {FLOW.map((step, i) => (
            <div key={step.title} className="flex items-center gap-4">
              <div className="w-56 rounded-2xl border-2 border-neon bg-gradient-to-b from-green-50 to-white p-6">
                <span className="text-3xl">{step.emoji}</span>
                <h3 className="mt-3 font-display text-base font-bold">{step.title}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{step.description}</p>
              </div>
              {i < FLOW.length - 1 && (
                <ArrowRight className="hidden h-6 w-6 shrink-0 text-neon sm:block" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button size="lg">Montar o meu concierge</Button>
        </div>
      </div>
    </section>
  )
}
