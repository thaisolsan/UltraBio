import { CreditCard, MessageCircle, RotateCcw, Shield } from "lucide-react"

const TRUST_FEATURES = [
  { icon: RotateCcw, label: "Garantia incondicional de 7 dias" },
  { icon: CreditCard, label: "Pagamento seguro via Stripe" },
  { icon: Shield, label: "Cancele quando quiser" },
  { icon: MessageCircle, label: "Suporte no WhatsApp" },
]

export default function GuaranteeSection() {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border-4 border-neon bg-white p-10 text-center sm:p-12">
          <p className="font-display text-6xl font-bold text-neon">7 dias</p>
          <h2 className="mt-4 font-display text-4xl font-bold">
            GARANTIA RISCO ZERO
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-secondary">
            Garantia incondicional de 7 dias. Assine, monte sua bio e teste tudo. Se
            em até 7 dias você sentir que não é pra você, devolvemos 100% do valor —
            sem perguntas, sem burocracia.
          </p>

          <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
            {TRUST_FEATURES.map((feature) => (
              <div key={feature.label} className="flex items-center gap-3">
                <feature.icon className="h-5 w-5 shrink-0 text-neon" />
                <span className="text-sm font-medium">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
