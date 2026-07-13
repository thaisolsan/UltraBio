import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RotateCcw, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Step = 0 | 1 | 2 | 3

const QUESTIONS = [
  {
    prompt: "Oi! Bem-vindo(a) 👋 Me conta rapidinho: hoje você tá buscando o quê?",
    options: ["Emagrecer", "Ganhar performance", "Só organizar a rotina"],
  },
  {
    prompt: "Entendi. E hoje, o que mais pesa pra você?",
    options: ["Falta de tempo", "Não sei por onde começar", "Já tentei e não funcionou"],
  },
]

const RECOMMENDATION = {
  title: "Mentoria Individual — 8 semanas",
  reason:
    "Baseado no que você me disse, isso aqui é pra você: acompanhamento direto, sem depender de força de vontade sozinho(a).",
  price: "R$397",
}

interface ChatBubble {
  from: "bot" | "user"
  text: string
}

export default function ConciergeDemo() {
  const [step, setStep] = useState<Step>(0)
  const [history, setHistory] = useState<ChatBubble[]>([
    { from: "bot", text: QUESTIONS[0].prompt },
  ])
  const [typing, setTyping] = useState(false)

  const handleAnswer = (answer: string) => {
    setHistory((h) => [...h, { from: "user", text: answer }])
    setTyping(true)

    window.setTimeout(() => {
      setTyping(false)
      if (step === 0) {
        setHistory((h) => [...h, { from: "bot", text: QUESTIONS[1].prompt }])
        setStep(1)
      } else if (step === 1) {
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            text: "Perfeito. Analisando seu catálogo pra encontrar a recomendação certa...",
          },
        ])
        setStep(2)
        window.setTimeout(() => setStep(3), 1200)
      }
    }, 700)
  }

  const reset = () => {
    setStep(0)
    setHistory([{ from: "bot", text: QUESTIONS[0].prompt }])
    setTyping(false)
  }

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
            Isto é uma simulação real do fluxo que seu cliente vai ver — sem
            numeração de pergunta, sem cara de formulário.
          </p>
        </div>

        <Card className="mt-10 flex h-[520px] flex-col overflow-hidden border-neutral-800 bg-neutral-900">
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

              {step === 3 && (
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
                    {RECOMMENDATION.title}
                  </h4>
                  <p className="mt-1 text-sm text-neutral-400">
                    {RECOMMENDATION.reason}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-semibold text-white">
                      {RECOMMENDATION.price}
                    </span>
                    <Button
                      size="sm"
                      className="bg-instagram-gradient rounded-full text-white"
                    >
                      Comprar agora
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-neutral-800 p-4">
            {step < 2 && !typing ? (
              <div className="flex flex-wrap gap-2">
                {QUESTIONS[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-pink-500 hover:text-white"
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : step === 3 ? (
              <p className="text-center text-xs text-neutral-500">
                Fim da simulação —{" "}
                <button
                  onClick={reset}
                  className="text-pink-400 underline-offset-2 hover:underline"
                >
                  ver de novo
                </button>
              </p>
            ) : (
              <p className="text-center text-xs text-neutral-500">
                Concierge digitando...
              </p>
            )}
          </div>
        </Card>
      </div>
    </section>
  )
}
