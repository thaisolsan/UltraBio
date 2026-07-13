import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MessageCircle, RotateCcw, Sparkles } from "lucide-react"
import { Link } from "wouter"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import {
  markDemoLeadClicked,
  resetSessionId,
  saveDemoProgress,
} from "@/lib/leads"
import { trackEvent } from "@/lib/tracking"

type Step =
  | "idle"
  | "name"
  | "origem"
  | "niche"
  | "catalog"
  | "funnels"
  | "phone"
  | "instagram"
  | "thinking"
  | "result"

const NICHE_OPTIONS = [
  "Advocacia",
  "Nutrição",
  "Criador de conteúdo",
  "Empreendedorismo digital",
  "Design",
  "Outro",
]

const ORIGEM_OPTIONS = [
  "Indicação de um amigo",
  "Instagram",
  "YouTube",
  "Google",
  "Facebook",
  "LinkedIn",
  "Outros",
]

const CATALOG_OPTIONS = ["1 a 4", "Mais de 4"]

const FUNNEL_OPTIONS = ["Não, é tudo junto", "Sim, preciso separar por campanha"]

const PLANS = {
  Starter: { slug: "starter", priceMonthly: 67, priceYearly: 56 },
  Pro: { slug: "pro", priceMonthly: 97, priceYearly: 81 },
  Elite: { slug: "elite", priceMonthly: 147, priceYearly: 122 },
} as const

type PlanName = keyof typeof PLANS

function recommendPlan(catalogSize: string, needsFunnels: boolean): PlanName {
  if (needsFunnels) return "Elite"
  if (catalogSize === "Mais de 4") return "Pro"
  return "Starter"
}

interface ChatBubble {
  from: "bot" | "user"
  text: string
}

export default function ConciergeDemo() {
  const [step, setStep] = useState<Step>("idle")
  const [history, setHistory] = useState<ChatBubble[]>([])
  const [typing, setTyping] = useState(false)
  const [inputValue, setInputValue] = useState("")

  const [name, setName] = useState("")
  const [niche, setNiche] = useState("")
  const [catalogSize, setCatalogSize] = useState("")
  const [needsFunnels, setNeedsFunnels] = useState(false)
  const [phone, setPhone] = useState("")
  const [recommendedPlan, setRecommendedPlan] = useState<PlanName | null>(null)
  const [ctaClicked, setCtaClicked] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [history, typing, step])

  const say = (text: string, next: Step, delay = 800) => {
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setHistory((h) => [...h, { from: "bot", text }])
      setStep(next)
    }, delay)
  }

  const startChat = () => {
    setHistory([])
    void trackEvent("demo_started", "/", "demo_iniciado")
    say(
      "Oi! Eu sou o concierge da UltraBio e vou te mostrar como isso funcionaria para o seu negócio 😊",
      "name",
      500
    )
    window.setTimeout(() => {
      setHistory((h) => [
        ...h,
        { from: "bot", text: "Pra começar, como posso te chamar?" },
      ])
    }, 1600)
  }

  const handleOrigem = (answer: string) => {
    setHistory((h) => [...h, { from: "user", text: answer }])
    void saveDemoProgress({ origem: answer })
    void trackEvent("demo_step", "/", "origem")
    say("Legal! E qual é o seu nicho ou área de atuação?", "niche")
  }

  const handleNiche = (answer: string) => {
    setNiche(answer)
    setHistory((h) => [...h, { from: "user", text: answer }])
    void saveDemoProgress({ niche: answer })
    void trackEvent("demo_step", "/", "nicho")

    const replies: Record<string, string> = {
      Advocacia: "Advocacia, entendi.",
      Nutrição: "Nutrição, legal.",
      "Criador de conteúdo": "Criador de conteúdo, top.",
      "Empreendedorismo digital": "Empreendedorismo digital, show.",
      Design: "Design, muito bom.",
      Outro: "Beleza.",
    }
    say(
      `${replies[answer] ?? "Entendi."} E hoje, quantos produtos ou serviços diferentes você vende?`,
      "catalog"
    )
  }

  const handleCatalogSize = (answer: string) => {
    setCatalogSize(answer)
    setHistory((h) => [...h, { from: "user", text: answer }])
    void saveDemoProgress({ catalogSize: answer })
    void trackEvent("demo_step", "/", "catalogo")
    say(
      "Certo. E você costuma rodar campanhas ou ofertas separadas — tipo um funil por rede social ou por produto?",
      "funnels"
    )
  }

  const handleFunnels = (answer: string) => {
    const funnels = answer === FUNNEL_OPTIONS[1]
    setNeedsFunnels(funnels)
    setHistory((h) => [...h, { from: "user", text: answer }])
    void saveDemoProgress({ needsFunnels: funnels })
    void trackEvent("demo_step", "/", "funis")
    say(
      "Show, já tenho uma boa ideia do seu momento. Me passa um número de WhatsApp pra eu te enviar os detalhes:",
      "phone"
    )
  }

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = inputValue.trim()
    if (!value) return
    setName(value)
    setHistory((h) => [...h, { from: "user", text: value }])
    setInputValue("")
    void saveDemoProgress({ name: value })
    void trackEvent("demo_step", "/", "nome")
    say(
      `Prazer, ${value.split(" ")[0]}! Como você conheceu a UltraBio?`,
      "origem"
    )
  }

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = inputValue.trim()
    if (!value) return
    setPhone(value)
    setHistory((h) => [...h, { from: "user", text: value }])
    setInputValue("")
    void saveDemoProgress({ contact: value })
    void trackEvent("demo_step", "/", "telefone")
    say(
      "Perfeito. Última coisa: qual é o @ do seu negócio no Instagram?",
      "instagram"
    )
  }

  const handleInstagramSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = inputValue.trim()
    if (!value) return
    setHistory((h) => [...h, { from: "user", text: value }])
    setInputValue("")

    const plan = recommendPlan(catalogSize, needsFunnels)
    setRecommendedPlan(plan)

    void saveDemoProgress({
      instagram: value,
      recommendedPlan: plan,
      billingCycle: "yearly",
    })

    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setHistory((h) => [
        ...h,
        {
          from: "bot",
          text: "Deixa eu olhar seu catálogo e seu nicho rapidinho pra te indicar o plano certo...",
        },
      ])
      setStep("thinking")
      window.setTimeout(() => setStep("result"), 1400)
    }, 700)
  }

  const handleWantPlan = async () => {
    setCtaClicked(true)
    void trackEvent("demo_cta_click", "/", "quero_esse_plano")
    try {
      await markDemoLeadClicked()
    } catch (err) {
      console.error("Falha ao registrar clique do demo:", err)
    }
  }

  const reset = () => {
    resetSessionId()
    setStep("idle")
    setHistory([])
    setTyping(false)
    setInputValue("")
    setName("")
    setNiche("")
    setCatalogSize("")
    setNeedsFunnels(false)
    setPhone("")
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
            Converse como se fosse seu próprio negócio e descubra, ao vivo, qual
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
            {step !== "idle" && (
              <button
                onClick={reset}
                className="flex items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar
              </button>
            )}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {step === "idle" && (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <div className="bg-instagram-gradient flex h-14 w-14 items-center justify-center rounded-full">
                  <MessageCircle className="h-7 w-7 text-white" />
                </div>
                <p className="max-w-xs text-sm text-neutral-400">
                  Clique abaixo pra falar com o concierge e ver, na prática,
                  como ele conduziria seu cliente até a recomendação certa.
                </p>
                <Button
                  onClick={startChat}
                  className="bg-instagram-gradient rounded-full text-white"
                >
                  Iniciar chat
                </Button>
              </div>
            )}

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

              {step === "result" && plan && recommendedPlan && (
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
                    <Link
                      href={`/cadastro?plan=${plan.slug}&billing=yearly&coupon=DEMO5&name=${encodeURIComponent(name)}&contact=${encodeURIComponent(phone)}`}
                      onClick={handleWantPlan}
                    >
                      <Button
                        size="sm"
                        disabled={ctaClicked}
                        className="bg-instagram-gradient rounded-full text-white"
                      >
                        Quero esse plano
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {step !== "idle" && (
            <div className="border-t border-neutral-800 p-4">
              {step === "niche" && !typing && (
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

              {step === "catalog" && !typing && (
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

              {step === "funnels" && !typing && (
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

              {step === "origem" && !typing && (
                <div className="flex flex-wrap gap-2">
                  {ORIGEM_OPTIONS.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleOrigem(option)}
                      className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-pink-500 hover:text-white"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {step === "name" && !typing && (
                <form onSubmit={handleNameSubmit} className="flex gap-2">
                  <Input
                    placeholder="Seu nome"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    autoFocus
                    required
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-instagram-gradient shrink-0 rounded-full text-white"
                  >
                    Enviar
                  </Button>
                </form>
              )}

              {step === "phone" && !typing && (
                <form onSubmit={handlePhoneSubmit} className="flex gap-2">
                  <Input
                    placeholder="WhatsApp (obrigatório)"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    autoFocus
                    required
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-instagram-gradient shrink-0 rounded-full text-white"
                  >
                    Enviar
                  </Button>
                </form>
              )}

              {step === "instagram" && !typing && (
                <form onSubmit={handleInstagramSubmit} className="flex gap-2">
                  <Input
                    placeholder="@seunegocio"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    autoFocus
                    required
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-instagram-gradient shrink-0 rounded-full text-white"
                  >
                    Enviar
                  </Button>
                </form>
              )}

              {step === "thinking" && (
                <p className="text-center text-xs text-neutral-500">
                  Concierge digitando...
                </p>
              )}

              {step === "result" && (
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
          )}
        </Card>
      </div>
    </section>
  )
}
