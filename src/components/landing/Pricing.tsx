import { useEffect, useRef, useState } from "react"
import { motion, type Variants } from "framer-motion"
import { Check } from "lucide-react"
import NumberFlow from "@number-flow/react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Sparkles } from "@/components/ui/sparkles"
import { TimelineContent } from "@/components/ui/timeline-animation"
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Starter",
    priceMonthly: 67,
    priceYearly: 56,
    promo: "1º mês por R$29,90",
    description: "Sua presença pronta pra vender",
    cta: "Começar com Starter",
    popular: false,
    features: [
      "Bio profissional + vitrine de produtos",
      "Catálogo (até 10 itens)",
      "Concierge com IA",
      "Dashboard básica (leads + analytics essencial)",
    ],
  },
  {
    name: "Pro",
    priceMonthly: 97,
    priceYearly: 81,
    description: "A IA que vende por você, 24h por dia",
    cta: "Começar com Pro",
    popular: true,
    features: [
      "Tudo do Starter",
      "Catálogo ilimitado",
      "Insights avançados de público",
      "Exportação de leads",
      "Domínio customizado",
    ],
  },
  {
    name: "Elite",
    priceMonthly: 147,
    priceYearly: 122,
    description: "Seu negócio rodando no automático",
    cta: "Começar com Elite",
    popular: false,
    features: [
      "Tudo do Pro",
      "Múltiplos concierges (funis por campanha/produto)",
      "Integrações (webhook, Zapier, n8n, WhatsApp API oficial)",
      "Suporte prioritário",
    ],
  },
]

function PricingSwitch({ onSwitch }: { onSwitch: (value: string) => void }) {
  const [selected, setSelected] = useState("0")

  const handleSwitch = (value: string) => {
    setSelected(value)
    onSwitch(value)
  }

  return (
    <div className="flex justify-center">
      <div className="relative z-10 mx-auto flex w-fit rounded-full border border-neutral-700 bg-neutral-900 p-1">
        <button
          onClick={() => handleSwitch("0")}
          className={cn(
            "relative z-10 h-10 w-fit rounded-full px-3 py-1 font-medium transition-colors sm:px-6 sm:py-2",
            selected === "0" ? "text-white" : "text-neutral-400"
          )}
        >
          {selected === "0" && (
            <motion.span
              layoutId="pricing-switch"
              className="bg-instagram-gradient absolute top-0 left-0 h-10 w-full rounded-full shadow-sm shadow-pink-600/40"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Mensal</span>
        </button>

        <button
          onClick={() => handleSwitch("1")}
          className={cn(
            "relative z-10 h-10 w-fit shrink-0 rounded-full px-3 py-1 font-medium transition-colors sm:px-6 sm:py-2",
            selected === "1" ? "text-white" : "text-neutral-400"
          )}
        >
          {selected === "1" && (
            <motion.span
              layoutId="pricing-switch"
              className="bg-instagram-gradient absolute top-0 left-0 h-10 w-full rounded-full shadow-sm shadow-pink-600/40"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative flex items-center gap-2">
            Anual
            <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">
              -15%
            </span>
          </span>
        </button>
      </div>
    </div>
  )
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)
  const [highlightedPlan, setHighlightedPlan] = useState<string | null>(null)
  const pricingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleRecommend = (event: Event) => {
      const detail = (event as CustomEvent<{ plan: string }>).detail
      setIsYearly(true)
      setHighlightedPlan(detail.plan)
    }
    window.addEventListener("ultrabio:recommend-plan", handleRecommend)
    return () =>
      window.removeEventListener("ultrabio:recommend-plan", handleRecommend)
  }, [])

  const revealVariants: Variants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { delay: i * 0.15, duration: 0.5 },
    }),
    hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
  }

  const togglePricingPeriod = (value: string) =>
    setIsYearly(Number.parseInt(value) === 1)

  return (
    <section
      id="pricing"
      ref={pricingRef}
      className="relative mx-auto overflow-hidden bg-black py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:70px_80px]" />
        <Sparkles
          density={700}
          direction="bottom"
          speed={0.6}
          color="#e1306c"
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />
      </div>

      <div
        className="pointer-events-none absolute top-0 left-[10%] right-[10%] h-full"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, #833ab4 0%, transparent 70%)",
          opacity: 0.35,
          mixBlendMode: "screen",
        }}
      />

      <article className="relative z-10 mx-auto mb-6 max-w-3xl space-y-2 px-4 text-center">
        <h2 className="text-4xl font-medium text-white">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
            staggerFrom="first"
            reverse
            containerClassName="justify-center"
            transition={{ type: "spring", stiffness: 250, damping: 40, delay: 0 }}
          >
            Um investimento no seu tempo e faturamento
          </VerticalCutReveal>
        </h2>

        <TimelineContent
          as="p"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="text-neutral-400"
        >
          Comece simples e suba de plano conforme vende mais. Garantia
          incondicional de 7 dias em qualquer plano.
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="pt-4"
        >
          <PricingSwitch onSwitch={togglePricingPeriod} />
        </TimelineContent>
      </article>

      <div className="relative z-10 mx-auto grid max-w-5xl gap-4 px-4 py-6 md:grid-cols-3">
        {PLANS.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={2 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
          >
            <Card
              className={cn(
                "relative h-full border-neutral-800 bg-gradient-to-b from-neutral-900 via-neutral-900 to-black",
                plan.popular && "z-20 shadow-[0px_-13px_200px_0px_#e1306c40]",
                highlightedPlan === plan.name &&
                  "ring-2 ring-pink-400 shadow-[0px_-13px_200px_0px_#e1306c60]"
              )}
            >
              {highlightedPlan === plan.name ? (
                <span className="bg-instagram-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold text-white">
                  Recomendado pra você
                </span>
              ) : (
                plan.popular && (
                  <span className="bg-instagram-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold text-white">
                    Mais escolhido
                  </span>
                )
              )}

              <CardHeader className="text-left">
                <h3 className="mb-2 text-3xl text-white">{plan.name}</h3>
                <div className="flex items-baseline">
                  <NumberFlow
                    format={{
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    }}
                    value={
                      isYearly
                        ? highlightedPlan === plan.name
                          ? Math.round(plan.priceYearly * 0.95)
                          : plan.priceYearly
                        : plan.priceMonthly
                    }
                    className="text-4xl font-semibold text-white"
                  />
                  <span className="ml-1 text-neutral-400">/mês</span>
                </div>
                {highlightedPlan === plan.name && isYearly ? (
                  <p className="text-xs font-medium text-pink-400">
                    Cupom DEMO5 aplicado (+5% OFF)
                  </p>
                ) : (
                  plan.promo &&
                  !isYearly && (
                    <p className="text-xs font-medium text-pink-400">
                      {plan.promo}
                    </p>
                  )
                )}
                <p className="mb-4 text-sm text-neutral-400">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <button
                  className={cn(
                    "mb-6 w-full rounded-xl p-4 text-lg font-medium text-white transition-transform hover:scale-[1.02]",
                    plan.popular
                      ? "bg-instagram-gradient shadow-lg shadow-pink-900/40"
                      : "border border-neutral-700 bg-gradient-to-t from-neutral-950 to-neutral-700 shadow-lg shadow-black/40"
                  )}
                >
                  {plan.cta}
                </button>

                <div className="space-y-3 border-t border-neutral-800 pt-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                        <span className="text-sm text-neutral-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>
    </section>
  )
}
