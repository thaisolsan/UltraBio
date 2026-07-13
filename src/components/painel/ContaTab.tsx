import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import type { Account, Niche } from "@/lib/types"

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export default function ContaTab({
  account,
  niche,
  onUpdated,
}: {
  account: Account
  niche: Niche | null
  onUpdated: () => void
}) {
  const [nomeNegocio, setNomeNegocio] = useState(account.nome_negocio ?? "")
  const [subdominio, setSubdominio] = useState(account.subdominio ?? "")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const slug = slugify(subdominio || nomeNegocio)
    const { error: updateError } = await supabase
      .from("accounts")
      .update({ nome_negocio: nomeNegocio, subdominio: slug })
      .eq("id", account.id)

    if (updateError) {
      setError(
        updateError.code === "23505"
          ? "Esse subdomínio já está em uso. Escolha outro."
          : "Não foi possível salvar. Tenta de novo?"
      )
    } else {
      setSubdominio(slug)
      onUpdated()
    }
    setSaving(false)
  }

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h2 className="text-xl font-medium text-white">Dados da conta</h2>
        <p className="mt-1 text-sm text-neutral-400">
          Nicho: {niche?.nome ?? "não definido"} · Plano:{" "}
          {account.plano ?? "nenhum ainda"} · Status: {account.status_assinatura}
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs text-neutral-500">
            Nome do negócio
          </label>
          <Input
            value={nomeNegocio}
            onChange={(e) => setNomeNegocio(e.target.value)}
            placeholder="Ex: Estúdio Fernanda Design"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-neutral-500">
            Subdomínio (sua bio pública)
          </label>
          <div className="flex items-center gap-2">
            <Input
              value={subdominio}
              onChange={(e) => setSubdominio(e.target.value)}
              placeholder="seunegocio"
            />
          </div>
          {account.subdominio && (
            <p className="mt-1 text-xs text-neutral-500">
              Sua bio: /bio/{account.subdominio}
            </p>
          )}
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <Button type="submit" disabled={saving} className="rounded-full">
          {saving ? "Salvando..." : "Salvar"}
        </Button>
      </form>
    </div>
  )
}
