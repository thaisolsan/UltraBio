import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section id="top" className="pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink-secondary">
          Um projeto LVTECH
        </p>

        <h1 className="mt-6 font-display text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          O link na bio que <em className="not-italic italic">entende seu cliente</em> e
          recomenda o produto certo.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-ink-secondary sm:text-lg">
          Pare de jogar vinte botões na cara de quem chega. O Linkcommerce faz 3
          perguntas rápidas, entende o momento da pessoa e mostra uma recomendação
          certeira, com explicação e botão de compra direto.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="w-full sm:w-auto">
            Quero vender no automático
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            Ver demonstração
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
