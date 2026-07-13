import { useEffect, useState } from "react"
import { useLocation, useSearch, Link } from "wouter"
import { Check, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createSignup } from "@/lib/leads"
import { trackEvent } from "@/lib/tracking"
import { cn } from "@/lib/utils"

const ORIGEM_OPTIONS = [
  "Indicação de um amigo",
  "Instagram",
  "YouTube",
  "Google",
  "Facebook",
  "LinkedIn",
  "Outros",
]

const PLANS = [
  {
    slug: "starter",
    name: "Starter",
    priceMonthly: 67,
    priceYearly: 56,
    popular: false,
    features: [
      "Bio profissional + vitrine de produtos",
      "Catálogo (até 4 itens)",
      "Concierge com IA",
    ],
  },
  {
    slug: "pro",
    name: "Pro",
    priceMonthly: 97,
    priceYearly: 81,
    popular: true,
    features: [
      "Tudo do Starter",
      "Catálogo ilimitado",
      "Dashboard premium (leads + analytics essencial)",
      "Insights avançados de público",
      "Exportação de leads",
      "Domínio customizado",
    ],
  },
  {
    slug: "elite",
    name: "Elite",
    priceMonthly: 147,
    priceYearly: 122,
    popular: false,
    features: [
      "Tudo do Pro",
      "Múltiplos concierges (Instagram, LinkedIn, TikTok)",
      "Integrações (Google Agenda, n8n, WhatsApp API oficial)",
      "Suporte prioritário",
    ],
  },
] as const

export default function Cadastro() {
  const [, setLocation] = useLocation()
  const search = useSearch()
  const params = new URLSearchParams(search)

  const [screen, setScreen] = useState<1 | 2>(1)
  const [planSlug, setPlanSlug] = useState(params.get("plan") ?? "pro")
  const [billing, setBilling] = useState(
    params.get("billing") === "yearly" ? "yearly" : "monthly"
  )
  const coupon = params.get("coupon")

  const [name, setName] = useState(params.get("name") ?? "")
  const [email, setEmail] = useState("")
  const [contact, setContact] = useState(params.get("contact") ?? "")
  const [documentType, setDocumentType] = useState<"cpf" | "cnpj">("cpf")
  const [documentNumber, setDocumentNumber] = useState("")
  const [origem, setOrigem] = useState("")
  const [planConfirmed, setPlanConfirmed] = useState(false)
  const [contactConsent, setContactConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void trackEvent("signup_started", "/cadastro")
  }, [])

  const plan = PLANS.find((p) => p.slug === planSlug) ?? PLANS[1]
  const hasCoupon = Boolean(coupon) && billing === "yearly"
  const basePrice = billing === "yearly" ? plan.priceYearly : plan.priceMonthly
  const finalPrice = hasCoupon ? Math.round(basePrice * 0.95) : basePrice

  const canSubmit =
    name.trim() &&
    email.trim() &&
    contact.trim() &&
    documentNumber.trim() &&
    origem &&
    planConfirmed &&
    contactConsent

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setSubmitting(true)
    setError(null)
    try {
      const signupId = await createSignup({
        name: name.trim(),
        email: email.trim(),
        contact: contact.trim(),
        documentType,
        documentNumber: documentNumber.trim(),
        contactConsent,
        plan: plan.slug,
        billingCycle: billing,
        coupon: hasCoupon ? coupon ?? undefined : undefined,
        origem,
      })
      void trackEvent("signup_completed", "/cadastro")
      setLocation(`/checkout?signup=${signupId}`)
    } catch (err) {
      console.error("Falha ao criar cadastro:", err)
      setError("Não conseguimos salvar seu cadastro agora. Tenta de novo?")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-neutral-400 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar
        </Link>

        <div className="mt-6 flex items-center justify-center gap-3">
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold",
              screen === 1
                ? "bg-instagram-gradient text-white"
                : "bg-neutral-800 text-neutral-400"
            )}
          >
            1
          </div>
          <span
            className={cn(
              "text-sm",
              screen === 1 ? "text-white" : "text-neutral-500"
            )}
          >
            Escolha o plano
          </span>
          <div className="h-px w-8 bg-neutral-700" />
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold",
              screen === 2
                ? "bg-instagram-gradient text-white"
                : "bg-neutral-800 text-neutral-400"
            )}
          >
            2
          </div>
          <span
            className={cn(
              "text-sm",
              screen === 2 ? "text-white" : "text-neutral-500"
            )}
          >
            Seus dados
          </span>
        </div>

        {screen === 1 && (
          <div className="mt-10">
            <h1 className="text-center text-3xl font-medium text-white sm:text-4xl">
              Escolha seu plano
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button
                onClick={() => setBilling("monthly")}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  billing === "monthly"
                    ? "bg-instagram-gradient text-white"
                    : "border border-neutral-700 text-neutral-400"
                )}
              >
                Mensal
              </button>
              <button
                onClick={() => setBilling("yearly")}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  billing === "yearly"
                    ? "bg-instagram-gradient text-white"
                    : "border border-neutral-700 text-neutral-400"
                )}
              >
                Anual · -15%
              </button>
            </div>

            {hasCoupon && (
              <p className="mt-4 text-center text-sm text-pink-400">
                Cupom {coupon} aplicado — +5% de desconto extra no anual
              </p>
            )}

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => {
                const selected = p.slug === planSlug
                const price = billing === "yearly" ? p.priceYearly : p.priceMonthly
                const discounted =
                  hasCoupon && selected
                    ? Math.round(price * 0.95)
                    : price
                return (
                  <button
                    key={p.slug}
                    onClick={() => setPlanSlug(p.slug)}
                    className={cn(
                      "relative rounded-2xl border p-6 text-left transition-colors",
                      selected
                        ? "border-pink-500 bg-neutral-900"
                        : "border-neutral-800 bg-neutral-950 hover:border-neutral-600"
                    )}
                  >
                    {p.popular && (
                      <span className="bg-instagram-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold text-white">
                        Mais escolhido
                      </span>
                    )}
                    <h3 className="text-xl font-medium text-white">{p.name}</h3>
                    <p className="mt-2 text-3xl font-semibold text-white">
                      R${discounted}
                      <span className="text-base font-normal text-neutral-400">
                        /mês
                      </span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-neutral-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                )
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                className="rounded-full"
                onClick={() => setScreen(2)}
              >
                Continuar
              </Button>
            </div>
          </div>
        )}

        {screen === 2 && (
          <div className="mx-auto mt-10 max-w-md">
            <h1 className="text-center text-3xl font-medium text-white sm:text-4xl">
              Seus dados
            </h1>

            <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Plano {plan.name}</p>
                  <p className="text-xs text-neutral-400">
                    {billing === "yearly" ? "Cobrança anual" : "Cobrança mensal"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-semibold text-white">
                    R${finalPrice}
                    <span className="text-sm font-normal text-neutral-400">
                      /mês
                    </span>
                  </p>
                  {hasCoupon && (
                    <p className="text-xs text-pink-400">Cupom {coupon} aplicado</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setScreen(1)}
                className="mt-3 text-xs text-neutral-400 underline-offset-2 hover:text-white hover:underline"
              >
                Trocar plano
              </button>
            </div>

            <form onSubmit={handleFinish} className="mt-6 space-y-3">
              <Input
                placeholder="Nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                placeholder="WhatsApp"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDocumentType("cpf")}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    documentType === "cpf"
                      ? "bg-instagram-gradient text-white"
                      : "border border-neutral-700 text-neutral-400"
                  )}
                >
                  Pessoa física (CPF)
                </button>
                <button
                  type="button"
                  onClick={() => setDocumentType("cnpj")}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    documentType === "cnpj"
                      ? "bg-instagram-gradient text-white"
                      : "border border-neutral-700 text-neutral-400"
                  )}
                >
                  Pessoa jurídica (CNPJ)
                </button>
              </div>
              <Input
                placeholder={documentType === "cpf" ? "CPF" : "CNPJ"}
                value={documentNumber}
                onChange={(e) => setDocumentNumber(e.target.value)}
                required
              />

              <div>
                <label className="mb-1 block text-xs text-neutral-500">
                  Como você conheceu a UltraBio?
                </label>
                <select
                  value={origem}
                  onChange={(e) => setOrigem(e.target.value)}
                  required
                  className="w-full rounded-full border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm text-white"
                >
                  <option value="">Selecione uma opção</option>
                  {ORIGEM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-2 pt-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={planConfirmed}
                  onChange={(e) => setPlanConfirmed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-pink-500"
                  required
                />
                Confirmo que quero assinar o plano <strong className="text-white">{plan.name}</strong> ({billing === "yearly" ? "anual" : "mensal"})
              </label>

              <label className="flex items-start gap-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={contactConsent}
                  onChange={(e) => setContactConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-pink-500"
                  required
                />
                Aceito que a equipe da UltraBio entre em contato pelo WhatsApp
                ou e-mail para confirmar meu plano
              </label>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <Button
                type="submit"
                size="lg"
                disabled={submitting || !canSubmit}
                className="w-full rounded-full"
              >
                {submitting ? "Salvando..." : "Finalizar"}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
