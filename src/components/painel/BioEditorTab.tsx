import { useEffect, useState } from "react"
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react"
import { Link } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"
import { isSafeUrl } from "@/lib/utils"
import type { BioBlock, BioBlockType } from "@/lib/types"

const BLOCK_TYPES: { value: BioBlockType; label: string }[] = [
  { value: "texto", label: "Texto" },
  { value: "link", label: "Link" },
  { value: "imagem", label: "Imagem" },
  { value: "video", label: "Vídeo" },
  { value: "destaque", label: "Destaque" },
]

function fieldsForType(tipo: BioBlockType) {
  switch (tipo) {
    case "texto":
    case "destaque":
      return [{ key: "texto", placeholder: "Texto do bloco" }]
    case "link":
      return [
        { key: "titulo", placeholder: "Título do link" },
        { key: "url", placeholder: "URL (https://...)" },
      ]
    case "imagem":
      return [{ key: "url", placeholder: "URL da imagem" }]
    case "video":
      return [{ key: "url", placeholder: "URL do vídeo" }]
    default:
      return []
  }
}

export default function BioEditorTab({
  accountId,
  subdominio,
}: {
  accountId: string
  subdominio: string | null
}) {
  const [blocks, setBlocks] = useState<BioBlock[]>([])
  const [loading, setLoading] = useState(true)
  const [newType, setNewType] = useState<BioBlockType>("texto")
  const [newContent, setNewContent] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    const { data } = await supabase
      .from("bio_blocks")
      .select("*")
      .eq("account_id", accountId)
      .order("ordem", { ascending: true })
    setBlocks(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (
      (newType === "link" || newType === "imagem" || newType === "video") &&
      newContent.url &&
      !isSafeUrl(newContent.url)
    ) {
      setError("Use uma URL http:// ou https:// válida.")
      return
    }

    const { error: insertError } = await supabase.from("bio_blocks").insert({
      account_id: accountId,
      tipo: newType,
      conteudo: newContent,
      ordem: blocks.length,
    })
    if (insertError) {
      setError("Não foi possível adicionar o bloco. Tenta de novo?")
      return
    }
    setNewContent({})
    load()
  }

  const handleDelete = async (id: string) => {
    const { error: deleteError } = await supabase
      .from("bio_blocks")
      .delete()
      .eq("id", id)
    if (deleteError) {
      setError("Não foi possível remover o bloco.")
      return
    }
    load()
  }

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= blocks.length) return
    const a = blocks[index]
    const b = blocks[targetIndex]

    const [r1, r2] = await Promise.all([
      supabase.from("bio_blocks").update({ ordem: b.ordem }).eq("id", a.id),
      supabase.from("bio_blocks").update({ ordem: a.ordem }).eq("id", b.id),
    ])
    if (r1.error || r2.error) {
      setError("Não foi possível reordenar. Tenta de novo?")
    }
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-white">Editor da bio</h2>
        {subdominio && (
          <Link
            href={`/bio/${subdominio}`}
            target="_blank"
            className="text-sm text-pink-400 hover:underline"
          >
            Ver bio pública →
          </Link>
        )}
      </div>

      <form
        onSubmit={handleAdd}
        className="mt-6 space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
      >
        <div className="flex flex-wrap gap-2">
          {BLOCK_TYPES.map((t) => (
            <button
              type="button"
              key={t.value}
              onClick={() => {
                setNewType(t.value)
                setNewContent({})
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                newType === t.value
                  ? "bg-instagram-gradient text-white"
                  : "border border-neutral-700 text-neutral-400"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {fieldsForType(newType).map((f) => (
          <Input
            key={f.key}
            placeholder={f.placeholder}
            value={newContent[f.key] ?? ""}
            onChange={(e) =>
              setNewContent({ ...newContent, [f.key]: e.target.value })
            }
          />
        ))}

        {error && <p className="text-sm text-red-400">{error}</p>}

        <Button type="submit" size="sm" className="gap-1.5 rounded-full">
          <Plus className="h-4 w-4" />
          Adicionar bloco
        </Button>
      </form>

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-sm text-neutral-500">Carregando...</p>
        ) : blocks.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhum bloco ainda.</p>
        ) : (
          blocks.map((block, i) => (
            <div
              key={block.id}
              className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-4"
            >
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  {block.tipo}
                </p>
                <p className="mt-1 text-sm text-white">
                  {Object.values(block.conteudo).join(" · ") || "(vazio)"}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleMove(i, -1)}
                  disabled={i === 0}
                  className="rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-white disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleMove(i, 1)}
                  disabled={i === blocks.length - 1}
                  className="rounded-full p-2 text-neutral-400 hover:bg-white/5 hover:text-white disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(block.id)}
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
