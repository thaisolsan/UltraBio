import { useEffect, useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"
import type { ConciergeFlow, Niche, NicheQuestion } from "@/lib/types"

export default function ConciergeTab({
  accountId,
  niche,
}: {
  accountId: string
  niche: Niche | null
}) {
  const [flow, setFlow] = useState<ConciergeFlow | null>(null)
  const [perguntas, setPerguntas] = useState<NicheQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase
      .from("concierge_flows")
      .select("*")
      .eq("account_id", accountId)
      .single()
      .then(({ data }) => {
        setFlow(data)
        setPerguntas(data?.perguntas ?? niche?.perguntas_padrao ?? [])
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const updateQuestion = (i: number, pergunta: string) => {
    setPerguntas((p) => p.map((q, idx) => (idx === i ? { ...q, pergunta } : q)))
  }

  const updateOptions = (i: number, raw: string) => {
    setPerguntas((p) =>
      p.map((q, idx) =>
        idx === i ? { ...q, opcoes: raw.split(",").map((o) => o.trim()) } : q
      )
    )
  }

  const removeQuestion = (i: number) => {
    setPerguntas((p) => p.filter((_, idx) => idx !== i))
  }

  const addQuestion = () => {
    setPerguntas((p) => [...p, { pergunta: "", opcoes: ["Opção 1", "Opção 2"] }])
  }

  const handleSave = async () => {
    setSaving(true)
    if (flow) {
      await supabase
        .from("concierge_flows")
        .update({ perguntas })
        .eq("id", flow.id)
    } else {
      await supabase.from("concierge_flows").insert({
        account_id: accountId,
        niche_id_origem: niche?.id ?? null,
        perguntas,
      })
    }
    setSaving(false)
  }

  if (loading) return <p className="text-sm text-neutral-500">Carregando...</p>

  return (
    <div>
      <h2 className="text-xl font-medium text-white">Concierge</h2>
      <p className="mt-1 max-w-lg text-sm text-neutral-400">
        Estas são as perguntas que o concierge faz pro visitante da sua bio,
        já pré-carregadas do seu nicho. Edite como quiser.
      </p>

      <div className="mt-6 space-y-4">
        {perguntas.map((q, i) => (
          <div
            key={i}
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4"
          >
            <div className="flex items-start gap-2">
              <div className="flex-1 space-y-2">
                <Input
                  value={q.pergunta}
                  onChange={(e) => updateQuestion(i, e.target.value)}
                  placeholder="Pergunta"
                />
                <Input
                  value={q.opcoes.join(", ")}
                  onChange={(e) => updateOptions(i, e.target.value)}
                  placeholder="Opções separadas por vírgula"
                />
              </div>
              <button
                onClick={() => removeQuestion(i)}
                className="rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addQuestion}
          className="gap-1.5 rounded-full"
        >
          <Plus className="h-4 w-4" />
          Nova pergunta
        </Button>
        <Button
          size="sm"
          onClick={handleSave}
          disabled={saving}
          className="rounded-full"
        >
          {saving ? "Salvando..." : "Salvar perguntas"}
        </Button>
      </div>
    </div>
  )
}
