import { Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DemoSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            BIO REAL, AO VIVO
          </h2>
          <p className="mt-4 text-lg font-semibold text-ink-secondary">
            Veja uma bio rodando de verdade.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-ink-secondary">
            Esta é a bio da Letícia Vaz, ao vivo, servida do mesmo servidor que vai
            servir a sua. Toque, interaja, navegue pelos blocos. É exatamente assim
            que vai funcionar pra você.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-border-subtle">
          <div className="flex items-center justify-between border-b border-border-subtle bg-white px-4 py-3">
            <span className="text-sm text-ink-secondary">linkcommerce.com/leticiavaz</span>
            <Maximize2 className="h-4 w-4 text-ink-secondary" />
          </div>
          <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-green-100 to-blue-100 p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white font-display text-xl font-bold shadow-sm">
              LV
            </div>
            <p className="font-display text-lg font-bold">Letícia Vaz</p>
            <p className="text-sm text-ink-secondary">Bio de demonstração interativa</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            Abrir a bio em tela cheia
          </Button>
          <Button size="lg" className="w-full sm:w-auto">
            Criar a minha agora
          </Button>
        </div>
      </div>
    </section>
  )
}
