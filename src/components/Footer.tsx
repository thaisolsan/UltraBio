import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Pronta para começar?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Sua vitrine inteligente pronta em 2 minutos. Assine agora e venda no
            automático.
          </p>
          <Button variant="neon" size="lg" className="mt-8">
            Criar conta e começar
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neon">
                <Zap className="h-3.5 w-3.5 text-ink" fill="currentColor" />
              </span>
              <span className="font-display text-base font-extrabold">
                linkcommerce
              </span>
            </div>
            <p className="mt-3 text-sm text-white/60">
              O link na bio que entende seu cliente e recomenda o produto certo.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Recursos
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#how" className="text-white/70 transition-colors hover:text-neon">
                  Como funciona
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-white/70 transition-colors hover:text-neon"
                >
                  Planos
                </a>
              </li>
              <li>
                <a href="#why" className="text-white/70 transition-colors hover:text-neon">
                  Por que LinkCommerce
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Contato
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:contato@linkcommerce.com"
                  className="text-white/70 transition-colors hover:text-neon"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/"
                  className="text-white/70 transition-colors hover:text-neon"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© 2026 LinkCommerce. Um projeto LVTECH. Todos os direitos reservados.</p>
          <p>Garantia de 7 dias</p>
        </div>
      </div>
    </footer>
  )
}
