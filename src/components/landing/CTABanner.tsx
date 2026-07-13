import { Link } from "wouter"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/tracking"

export default function CTABanner() {
  return (
    <section className="bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-instagram-gradient mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-20 text-center text-white">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Pare de mostrar opções.
          <br />
          Comece a conduzir decisões.
        </h2>
        <Link href="/cadastro?plan=starter">
          <Button
            size="lg"
            className="mt-8 rounded-full bg-black text-white hover:bg-black/80"
            onClick={() => trackEvent("cta_click", "/", "cta_banner_final")}
          >
            Quero vender com a UltraBio
          </Button>
        </Link>
        <p className="mt-4 text-sm text-white/80">
          Garantia incondicional de 7 dias, sem burocracia
        </p>
      </div>
    </section>
  )
}
