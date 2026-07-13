import { useEffect, useState } from "react"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import type { Niche } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function NicheSelector({
  accountId,
  onSelected,
  onLogout,
}: {
  accountId: string
  onSelected: () => void
  onLogout: () => void
}) {
  const [niches, setNiches] = useState<Niche[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from("niches")
      .select("*")
      .eq("ativo", true)
      .then(({ data }) => setNiches(data ?? []))
  }, [])

  const handleConfirm = async () => {
    if (!selected) return
    setSaving(true)
    setError(null)
    const niche = niches.find((n) => n.id === selected)

    const { error: accountError } = await supabase
      .from("accounts")
      .update({ niche_id: selected })
      .eq("id", accountId)

    if (accountError) {
      setError("Não foi possível salvar seu nicho. Tenta de novo?")
      setSaving(false)
      return
    }

    if (niche) {
      const { error: flowError } = await supabase
        .from("concierge_flows")
        .upsert(
          {
            account_id: accountId,
            niche_id_origem: niche.id,
            perguntas: niche.perguntas_padrao,
          },
          { onConflict: "account_id" }
        )
      if (flowError) {
        setError("Não foi possível configurar o concierge. Tenta de novo?")
        setSaving(false)
        return
      }
    }

    setSaving(false)
    onSelected()
  }

  return (
    <div className="min-h-screen bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={onLogout} className="gap-1.5">
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <h1 className="text-center text-3xl font-medium text-white sm:text-4xl">
          Qual é a sua área?
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-center text-neutral-400">
          Isso pré-configura o catálogo e as perguntas do concierge pra sua
          área. Você pode editar tudo depois.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {niches.map((n) => (
            <button
              key={n.id}
              onClick={() => setSelected(n.id)}
              className={cn(
                "rounded-2xl border p-5 text-left transition-colors",
                selected === n.id
                  ? "border-pink-500 bg-neutral-900"
                  : "border-neutral-800 bg-neutral-950 hover:border-neutral-600"
              )}
            >
              <p className="font-medium text-white">{n.nome}</p>
              <p className="mt-1 text-xs text-neutral-500">
                {n.perguntas_padrao[0]?.pergunta ?? "Template genérico"}
              </p>
            </button>
          ))}
        </div>

        {error && <p className="mt-4 text-center text-sm text-red-400">{error}</p>}

        <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            className="rounded-full"
            disabled={!selected || saving}
            onClick={handleConfirm}
          >
            {saving ? "Configurando..." : "Continuar"}
          </Button>
        </div>
      </div>
    </div>
  )
}
