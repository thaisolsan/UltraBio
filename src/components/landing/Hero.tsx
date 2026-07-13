import { Link } from "wouter"
import { HeroGeometric } from "@/components/ui/shape-landing-hero"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/tracking"

export default function Hero() {
  return (
    <div id="top">
      <HeroGeometric
        badge="UltraBio"
        title1="O link na bio que"
        title2="entende seu cliente"
        description="Sem quiz, sem cara de formulário: seu visitante conversa por segundos e recebe a recomendação certa do seu catálogo, com motivo e botão de compra direto."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/cadastro">
            <Button
              size="lg"
              className="rounded-full"
              onClick={() => trackEvent("cta_click", "/", "hero_quero_vender")}
            >
              Quero vender com a UltraBio
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="lg"
            className="rounded-full text-white hover:bg-white/10 hover:text-white"
            onClick={() => {
              trackEvent("cta_click", "/", "hero_ver_demonstracao")
              document
                .querySelector("#demo")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Ver demonstração
          </Button>
        </div>
      </HeroGeometric>
    </div>
  )
}
