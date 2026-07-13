import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "STARTER",
    price: "R$97/mês",
    subtitle: "Sua presença pronta pra vender.",
    dailyPrice: "≈ R$3,23/dia · ou R$81/mês no anual",
    features: [
      "Bio profissional + vitrine de produtos",
      "Captura de contato no WhatsApp",
      "Setup guiado em minutos",
      "Concierge com IA",
      "Analytics de conversão",
      "Agendamento",
    ],
    cta: "Começar com Starter",
    highlighted: false,
  },
  {
    name: "PRO",
    price: "R$147/mês",
    subtitle: "A IA que vende por você, 24h por dia.",
    dailyPrice: "≈ R$4,90/dia · ou R$123/mês no anual",
    features: [
      "Tudo do Starter",
      "Concierge com IA: conversa e indica o produto",
      "CRM de leads + notificação na hora",
      "Analytics de cliques e conversão",
      "Agendamento",
    ],
    cta: "Começar com Pro",
    highlighted: true,
    badge: "MAIS ESCOLHIDO",
  },
  {
    name: "ELITE",
    price: "R$197/mês",
    subtitle: "Seu negócio rodando no automático.",
    dailyPrice: "≈ R$6,57/dia · ou R$164/mês no anual",
    features: [
      "Tudo do Pro",
      "Agenda + sincronização de calendário",
      "IA turbinada (limites ampliados)",
      "Insights avançados + suporte prioritário",
    ],
    cta: "Começar com Elite",
    highlighted: false,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-surface-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">PLANOS</h2>
          <p className="mt-4 text-lg font-semibold text-ink-secondary">
            Um investimento no seu tempo e faturamento.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-ink-secondary">
            Comece simples e suba de plano conforme vende mais. Cada nível inclui
            tudo do anterior.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border-2 border-border-subtle bg-white p-8",
                plan.highlighted &&
                  "border-neon bg-gradient-to-b from-green-50 to-white shadow-lg lg:scale-105"
              )}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neon px-3 py-1 text-xs font-bold uppercase text-ink">
                  {plan.badge}
                </span>
              )}

              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{plan.subtitle}</p>

              <p className="mt-6 font-display text-4xl font-black">{plan.price}</p>
              <p className="mt-1 text-xs text-ink-secondary">{plan.dailyPrice}</p>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "default" : "outline"}
                className="mt-8 w-full justify-center"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
