import { useEffect, useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"
import { cn } from "@/lib/utils"
import { PLAN_CATALOG_LIMITS, type CatalogItem, type Niche } from "@/lib/types"

const EMPTY_FORM = {
  nome: "",
  preco: "",
  nivel: "",
  objetivo: "",
  dor_que_resolve: "",
}

export default function CatalogTab({
  accountId,
  plano,
  niche,
}: {
  accountId: string
  plano: string | null
  niche: Niche | null
}) {
  const [items, setItems] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [extra, setExtra] = useState<Record<string, string>>({})
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const limit = PLAN_CATALOG_LIMITS[plano ?? ""] ?? 4
  const atLimit = limit !== null && items.length >= limit && !editingId

  const load = async () => {
    const { data } = await supabase
      .from("catalog_items")
      .select("*")
      .eq("account_id", accountId)
      .order("criado_em", { ascending: false })
    setItems(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setExtra({})
    setEditingId(null)
    setShowForm(false)
    setError(null)
  }

  const handleEdit = (item: CatalogItem) => {
    setForm({
      nome: item.nome,
      preco: item.preco?.toString() ?? "",
      nivel: item.nivel ?? "",
      objetivo: item.objetivo ?? "",
      dor_que_resolve: item.dor_que_resolve ?? "",
    })
    setExtra(item.atributos_extra ?? {})
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    const { error: deleteError } = await supabase
      .from("catalog_items")
      .delete()
      .eq("id", id)
    if (deleteError) {
      setError("Não foi possível remover o item.")
      return
    }
    load()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nome.trim()) return
    setError(null)

    const payload = {
      account_id: accountId,
      nome: form.nome.trim(),
      preco: form.preco ? Number(form.preco) : null,
      nivel: form.nivel || null,
      objetivo: form.objetivo || null,
      dor_que_resolve: form.dor_que_resolve || null,
      atributos_extra: extra,
    }

    const { error: saveError } = editingId
      ? await supabase.from("catalog_items").update(payload).eq("id", editingId)
      : await supabase.from("catalog_items").insert(payload)

    if (saveError) {
      setError(
        saveError.message.includes("Limite")
          ? "Você atingiu o limite de itens do seu plano."
          : "Não foi possível salvar. Tenta de novo?"
      )
      return
    }
    resetForm()
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium text-white">Catálogo</h2>
          <p className="mt-1 text-sm text-neutral-400">
            {items.length}
            {limit !== null && ` de ${limit}`} itens cadastrados
          </p>
        </div>
        {!showForm && (
          <Button
            size="sm"
            className="gap-1.5 rounded-full"
            disabled={atLimit}
            onClick={() => setShowForm(true)}
          >
            <Plus className="h-4 w-4" />
            Novo item
          </Button>
        )}
      </div>

      {atLimit && !showForm && (
        <p className="mt-3 text-xs text-pink-400">
          Seu plano atual permite até {limit} itens. Faça upgrade pra
          cadastrar mais.
        </p>
      )}

      {error && !showForm && (
        <p className="mt-3 text-sm text-red-400">{error}</p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
        >
          <Input
            placeholder="Nome do produto/serviço"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Preço (R$)"
              type="number"
              value={form.preco}
              onChange={(e) => setForm({ ...form, preco: e.target.value })}
            />
            <Input
              placeholder="Nível (ex: iniciante)"
              value={form.nivel}
              onChange={(e) => setForm({ ...form, nivel: e.target.value })}
            />
          </div>
          <Input
            placeholder="Objetivo que atende"
            value={form.objetivo}
            onChange={(e) => setForm({ ...form, objetivo: e.target.value })}
          />
          <Input
            placeholder="Dor que resolve"
            value={form.dor_que_resolve}
            onChange={(e) =>
              setForm({ ...form, dor_que_resolve: e.target.value })
            }
          />

          {niche?.campos_catalogo_extra.map((field) => (
            <div key={field.key}>
              {field.type === "select" ? (
                <select
                  value={extra[field.key] ?? ""}
                  onChange={(e) =>
                    setExtra({ ...extra, [field.key]: e.target.value })
                  }
                  className="w-full rounded-full border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm text-white"
                >
                  <option value="">{field.label}</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  placeholder={field.label}
                  value={extra[field.key] ?? ""}
                  onChange={(e) =>
                    setExtra({ ...extra, [field.key]: e.target.value })
                  }
                />
              )}
            </div>
          ))}

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="flex gap-2">
            <Button type="submit" size="sm" className="rounded-full">
              {editingId ? "Salvar alterações" : "Adicionar"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetForm}
            >
              Cancelar
            </Button>
          </div>
        </form>
      )}

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-sm text-neutral-500">Carregando...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Nenhum item cadastrado ainda.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-4"
              )}
            >
              <div>
                <p className="font-medium text-white">{item.nome}</p>
                <p className="text-xs text-neutral-500">
                  {item.preco ? `R$${item.preco}` : "Sem preço"}
                  {item.nivel && ` · ${item.nivel}`}
                  {item.objetivo && ` · ${item.objetivo}`}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(item)}
                  className="rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-white"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
