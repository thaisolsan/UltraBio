import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RotateCcw, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { createDemoLead, markDemoLeadClicked, resetSessionId } from "@/lib/leads"

type Step = 0 | 1 | 2 | 3 | 4 | 5

const NICHE_OPTIONS = [
  "Advocacia",
  "Nutrição",
  "Criador de conteúdo",
  "Empreendedorismo digital",
  "Design",
  "Outro",
]

const CATALOG_OPTIONS = ["1 a 2", "3 a 10", "Mais de 10"]

const FUNNEL_OPTIONS = ["Não, é tudo junto", "Sim, preciso separar por campanha"]

const PLANS = {
  Starter: { priceMonthly: 67, priceYearly: 56 },
  Pro: { priceMonthly: 97, priceYearly: 81 },
  Elite: { priceMonthly: 147, priceYearly: 122 },
} as const

type PlanName = keyof typeof PLANS

function recommendPlan(catalogSize: string, needsFunnels: boolean): PlanName {
  if (needsFunnels) return "Elite"
  if (catalogSize === "3 a 10" || catalogSize === "Mais de 10") return "Pro"
  return "Starter"
}

interface ChatBubble {
  from: "bot" | "user"
  text: string
}

export default function ConciergeDemo() {
  const [step, setStep] = useState<Step>(0)
  const [history, setHistory] = useState<ChatBubble[]>([
    {
      from: "bot",
      text: "Oi! Antes de tudo: qual é o seu nicho ou área de atuação?",
    },
  ])
  const [typing, setTyping] = useState(false)
  const [niche, setNiche] = useState("")
  const [catalogSize, setCatalogSize] = useState("")
  const [needsFunnels, setNeedsFunnels] = useState(false)
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [recommendedPlan, setRecommendedPlan] = useState<PlanName | null>(null)
  const [ctaClicked, setCtaClicked] = useState(false)

  const advanceWithBotMessage = (text: string, next: Step, delay = 700) => {
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setHistory((h) => [...h, { from: "bot", text }])
      setStep(next)
    }, delay)
  }

  const handleNiche = (answer: string) => {
    setNiche(answer)
    setHistory((h) => [...h, { from: "user", text: answer }])
    advanceWithBotMessage(
      "Entendi. Quantos produtos, serviços ou ofertas você vende hoje?",
      1
    )
  }

  const handleCatalogSize = (answer: string) => {
    setCatalogSize(answer)
    setHistory((h) => [...h, { from: "user", text: answer }])
    advanceWithBotMessage(
      "Você roda campanhas ou ofertas separadas (ex: um funil por produto ou por rede social)?",
      2
    )
  }

  const handleFunnels = (answer: string) => {
    const funnels = answer === FUNNEL_OPTIONS[1]
    setNeedsFunnels(funnels)
    setHistory((h) => [...h, { from: "user", text: answer }])
    advanceWithBotMessage(
      "Perfeito, já entendi seu momento. Me passa seu nome e um contato pra eu te mostrar o plano ideal:",
      3
    )
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim()) return

    setHistory((h) => [
      ...h,
      { from: "user", text: `${name.trim()} · ${contact.trim()}` },
    ])
    setSubmitting(true)
    setStep(4)

    const plan = recommendPlan(catalogSize, needsFunnels)
    setRecommendedPlan(plan)

    try {
      await createDemoLead({
        name: name.trim(),
        contact: contact.trim(),
        niche,
        catalogSize,
        needsFunnels,
        recommendedPlan: plan,
        billingCycle: "yearly",
      })
    } catch (err) {
      console.error("Falha ao salvar lead do demo:", err)
    } finally {
      setSubmitting(false)
    }

    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setHistory((h) => [
        ...h,
        {
          from: "bot",
          text: "Analisando seu catálogo e seu nicho pra encontrar o plano certo...",
        },
      ])
      window.setTimeout(() => setStep(5), 1000)
    }, 700)
  }

  const handleWantPlan = async () => {
    setCtaClicked(true)
    try {
      await markDemoLeadClicked()
    } catch (err) {
      console.error("Falha ao registrar clique do demo:", err)
    }

    if (recommendedPlan) {
      window.dispatchEvent(
        new CustomEvent("ultrabio:recommend-plan", {
          detail: { plan: recommendedPlan },
        })
      )
    }
    document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })
  }

  const reset = () => {
    resetSessionId()
    setStep(0)
    setHistory([
      {
        from: "bot",
        text: "Oi! Antes de tudo: qual é o seu nicho ou área de atuação?",
      },
    ])
    setTyping(false)
    setNiche("")
    setCatalogSize("")
    setNeedsFunnels(false)
    setName("")
    setContact("")
    setRecommendedPlan(null)
    setCtaClicked(false)
  }

  const plan = recommendedPlan ? PLANS[recommendedPlan] : null
  const discountedYearly = plan ? Math.round(plan.priceYearly * 0.95) : null

  return (
    <section id="demo" className="bg-neutral-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="bg-instagram-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5" />
            Experimente agora
          </span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Veja o Concierge IA em ação
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Responda como se fosse seu próprio negócio e descubra, ao vivo, qual
            plano combina com você — com 5% de desconto extra no anual.
          </p>
        </div>

        <Card className="mt-10 flex h-[560px] flex-col overflow-hidden border-neutral-800 bg-neutral-900">
          <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/80 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="bg-instagram-gradient flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white">
                U
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  Concierge UltraBio
                </p>
                <p className="text-xs text-green-400">● online</p>
              </div>
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reiniciar
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            <AnimatePresence initial={false}>
              {history.map((bubble, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "flex",
                    bubble.from === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                      bubble.from === "user"
                        ? "bg-instagram-gradient rounded-tr-sm text-white"
                        : "rounded-tl-sm bg-neutral-800 text-neutral-100"
                    )}
                  >
                    {bubble.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-neutral-800 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-neutral-500"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 5 && plan && recommendedPlan && (
                <motion.div
                  key="recommendation"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-pink-500/30 bg-gradient-to-br from-neutral-900 to-neutral-800 p-4"
                >
                  <p className="text-xs font-semibold text-pink-400">
                    RECOMENDAÇÃO PRA VOCÊ
                  </p>
                  <h4 className="mt-1 font-medium text-white">
                    Plano {recommendedPlan}
                  </h4>
                  <p className="mt-1 text-sm text-neutral-400">
                    Baseado no seu nicho ({niche || "seu segmento"}) e no
                    tamanho do seu catálogo, esse é o plano que cobre o que você
                    precisa hoje.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-semibold text-white">
                      R${discountedYearly}/mês
                    </span>
                    <span className="text-xs text-neutral-500 line-through">
                      R${plan.priceYearly}
                    </span>
                    <span className="rounded-full bg-pink-500/15 px-2 py-0.5 text-[10px] font-semibold text-pink-400">
                      +5% OFF no anual
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-neutral-500">
                      Cupom DEMO5 aplicado automaticamente
                    </span>
                    <Button
                      size="sm"
                      onClick={handleWantPlan}
                      disabled={ctaClicked}
                      className="bg-instagram-gradient rounded-full text-white"
                    >
                      {ctaClicked ? "Plano selecionado ✓" : "Quero esse plano"}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-neutral-800 p-4">
            {step === 0 && !typing && (
              <div className="flex flex-wrap gap-2">
                {NICHE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleNiche(option)}
                    className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-pink-500 hover:text-white"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {step === 1 && !typing && (
              <div className="flex flex-wrap gap-2">
                {CATALOG_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleCatalogSize(option)}
                    className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-pink-500 hover:text-white"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && !typing && (
              <div className="flex flex-wrap gap-2">
                {FUNNEL_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleFunnels(option)}
                    className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-pink-500 hover:text-white"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && !typing && (
              <form onSubmit={handleLeadSubmit} className="flex flex-col gap-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <Input
                    placeholder="WhatsApp ou e-mail"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-instagram-gradient rounded-full text-white"
                >
                  Ver meu plano recomendado
                </Button>
              </form>
            )}

            {(step === 4 || (step === 5 && submitting)) && (
              <p className="text-center text-xs text-neutral-500">
                Concierge digitando...
              </p>
            )}

            {step === 5 && !submitting && (
              <p className="text-center text-xs text-neutral-500">
                Fim da simulação —{" "}
                <button
                  onClick={reset}
                  className="text-pink-400 underline-offset-2 hover:underline"
                >
                  ver de novo
                </button>
              </p>
            )}
          </div>
        </Card>
      </div>
    </section>
  )
}
