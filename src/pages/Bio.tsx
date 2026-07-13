import { useEffect, useRef, useState } from "react"
import { useParams } from "wouter"
import { AnimatePresence, motion } from "framer-motion"
import { ExternalLink, MessageCircle, Sparkles } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn, isSafeUrl } from "@/lib/utils"
import type { BioBlock, CatalogItem, NicheQuestion } from "@/lib/types"

/** Public visitors can only ever see these columns of `accounts` — the
 * anon role's column privileges are restricted at the database level
 * (see migration fix_cross_tenant_data_leak), so selecting anything
 * else here would fail. */
interface PublicAccount {
  id: string
  nome_negocio: string | null
  subdominio: string | null
  niche_id: string | null
}

function recommendItem(
  items: CatalogItem[],
  answers: Record<string, string>
): CatalogItem | null {
  if (items.length === 0) return null
  const answerValues = Object.values(answers).map((v) => v.toLowerCase())

  let best = items[0]
  let bestScore = -1
  for (const item of items) {
    const fields = [
      item.nivel,
      item.objetivo,
      item.dor_que_resolve,
      ...Object.values(item.atributos_extra ?? {}),
    ]
      .filter(Boolean)
      .map((f) => f!.toLowerCase())

    let score = 0
    for (const field of fields) {
      if (answerValues.some((a) => a.includes(field) || field.includes(a))) {
        score++
      }
    }
    if (score > bestScore) {
      bestScore = score
      best = item
    }
  }
  return best
}

function BlockRenderer({ block }: { block: BioBlock }) {
  switch (block.tipo) {
    case "texto":
    case "destaque":
      return (
        <div
          className={cn(
            "rounded-2xl p-4 text-center",
            block.tipo === "destaque"
              ? "bg-instagram-gradient text-white"
              : "border border-neutral-800 bg-neutral-900 text-neutral-200"
          )}
        >
          {block.conteudo.texto}
        </div>
      )
    case "link":
      if (!isSafeUrl(block.conteudo.url ?? "")) return null
      return (
        <a
          href={block.conteudo.url}
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-white transition-colors hover:border-pink-500"
        >
          {block.conteudo.titulo}
          <ExternalLink className="h-4 w-4" />
        </a>
      )
    case "imagem":
      if (!isSafeUrl(block.conteudo.url ?? "")) return null
      return (
        <img
          src={block.conteudo.url}
          alt=""
          className="w-full rounded-2xl border border-neutral-800"
        />
      )
    case "video":
      if (!isSafeUrl(block.conteudo.url ?? "")) return null
      return (
        <div className="aspect-video overflow-hidden rounded-2xl border border-neutral-800">
          <iframe
            src={block.conteudo.url}
            className="h-full w-full"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerPolicy="no-referrer"
          />
        </div>
      )
    default:
      return null
  }
}

export default function Bio() {
  const { subdominio } = useParams()
  const [account, setAccount] = useState<PublicAccount | null>(null)
  const [blocks, setBlocks] = useState<BioBlock[]>([])
  const [items, setItems] = useState<CatalogItem[]>([])
  const [perguntas, setPerguntas] = useState<NicheQuestion[]>([])
  const [notFound, setNotFound] = useState(false)

  const [chatOpen, setChatOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [recommendation, setRecommendation] = useState<CatalogItem | null>(null)
  const [leadSaved, setLeadSaved] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!subdominio) return
    supabase
      .from("accounts")
      .select("id, nome_negocio, subdominio, niche_id")
      .eq("subdominio", subdominio)
      .single()
      .then(async ({ data }) => {
        if (!data) {
          setNotFound(true)
          return
        }
        setAccount(data)
        await supabase.rpc("log_analytics_event", {
          p_account_id: data.id,
          p_tipo_evento: "visita",
          p_item_id: null,
        })

        const [{ data: blockData }, { data: itemData }, { data: flowData }] =
          await Promise.all([
            supabase
              .from("bio_blocks")
              .select("*")
              .eq("account_id", data.id)
              .eq("ativo", true)
              .order("ordem"),
            supabase
              .from("catalog_items")
              .select("*")
              .eq("account_id", data.id)
              .eq("ativo", true),
            supabase
              .from("concierge_flows")
              .select("perguntas")
              .eq("account_id", data.id)
              .single(),
          ])

        setBlocks(blockData ?? [])
        setItems(itemData ?? [])
        setPerguntas(flowData?.perguntas ?? [])
      })
  }, [subdominio])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [step, chatOpen])

  const startChat = () => {
    setChatOpen(true)
    setStep(0)
    setAnswers({})
    setRecommendation(null)
    setLeadSaved(false)
    if (account) {
      supabase
        .rpc("log_analytics_event", {
          p_account_id: account.id,
          p_tipo_evento: "concierge_iniciado",
          p_item_id: null,
        })
        .then(undefined, (err) => console.error("Falha ao registrar evento:", err))
    }
  }

  const handleAnswer = (opcao: string) => {
    const pergunta = perguntas[step]
    setAnswers((a) => ({ ...a, [pergunta.pergunta]: opcao }))
    setStep((s) => s + 1)
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || !account) return

    const item = recommendItem(items, answers)
    setRecommendation(item)

    await supabase.rpc("log_analytics_event", {
      p_account_id: account.id,
      p_tipo_evento: "concierge_concluido",
      p_item_id: item?.id ?? null,
    })

    await supabase.rpc("create_lead", {
      p_account_id: account.id,
      p_nome: name.trim(),
      p_whatsapp: contact.trim(),
      p_email: null,
      p_produto_recomendado_id: item?.id ?? null,
      p_respostas: answers,
    })

    setLeadSaved(true)
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-neutral-500">Essa bio não existe.</p>
      </div>
    )
  }

  if (!account) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-neutral-500">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <div className="bg-instagram-gradient mx-auto flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white">
            {(account.nome_negocio ?? "U").charAt(0)}
          </div>
          <h1 className="mt-3 text-xl font-medium text-white">
            {account.nome_negocio ?? "UltraBio"}
          </h1>
        </div>

        <div className="mt-8 space-y-3">
          {blocks.map((block) => (
            <BlockRenderer key={block.id} block={block} />
          ))}
        </div>

        {perguntas.length > 0 && !chatOpen && (
          <button
            onClick={startChat}
            className="bg-instagram-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-medium text-white"
          >
            <MessageCircle className="h-5 w-5" />
            Encontrar o produto certo pra mim
          </button>
        )}

        {chatOpen && (
          <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <AnimatePresence mode="wait">
              {step < perguntas.length && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="text-sm text-white">
                    {perguntas[step].pergunta}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {perguntas[step].opcoes.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 hover:border-pink-500 hover:text-white"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step >= perguntas.length && !leadSaved && (
                <motion.form
                  key="lead-form"
                  onSubmit={handleLeadSubmit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <p className="text-sm text-white">
                    Perfeito! Me passa seu nome e WhatsApp pra eu te mostrar a
                    recomendação:
                  </p>
                  <Input
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <Input
                    placeholder="WhatsApp"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="w-full rounded-full"
                  >
                    Ver recomendação
                  </Button>
                </motion.form>
              )}

              {leadSaved && (
                <motion.div
                  key="recommendation"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-pink-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    RECOMENDAÇÃO PRA VOCÊ
                  </p>
                  {recommendation ? (
                    <>
                      <p className="mt-1 font-medium text-white">
                        {recommendation.nome}
                      </p>
                      {recommendation.preco && (
                        <p className="text-lg font-semibold text-white">
                          R${recommendation.preco}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-1 text-sm text-neutral-400">
                      Ainda não temos um item cadastrado, mas já recebemos seu
                      contato — {account.nome_negocio ?? "a equipe"} vai falar
                      com você.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>
        )}
      </div>
    </div>
  )
}
