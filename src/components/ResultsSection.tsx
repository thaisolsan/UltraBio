import { Edit3, Gauge, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const RESULTS = [
  {
    icon: Zap,
    title: "Setup em 2 min",
    description: "Configure sua bio em apenas 2 minutos",
  },
  {
    icon: Gauge,
    title: "Performance A no PageSpeed",
    description: "Carregamento ultra-rápido e otimizado",
  },
  {
    icon: Edit3,
    title: "Edição ao vivo",
    description: "Faça alterações em tempo real",
  },
]

export default function ResultsSection() {
  return (
    <section className="bg-gradient-to-b from-white to-surface-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-4xl font-bold sm:text-5xl">
          RESULTADO REAL
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {RESULTS.map((result) => (
            <div
              key={result.title}
              className="rounded-2xl border border-border-subtle bg-white p-6 text-center"
            >
              <result.icon className="mx-auto h-8 w-8 text-neon" />
              <h3 className="mt-4 font-display text-lg font-bold">{result.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{result.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" size="lg">
            ABRIR BIO COMPLETA
          </Button>
        </div>
      </div>
    </section>
  )
}
