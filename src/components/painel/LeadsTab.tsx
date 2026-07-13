import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Lead } from "@/lib/types"
import { cn } from "@/lib/utils"

interface AnalyticsSummary {
  visitas: number
  concierge_iniciado: number
  concierge_concluido: number
}

const STATUS_LABEL: Record<Lead["status"], string> = {
  novo: "Novo",
  contatado: "Contatado",
  convertido: "Convertido",
}

export default function LeadsTab({ accountId }: { accountId: string }) {
  const [leads, setLeads] = useState<Lead[]>([])
  const [summary, setSummary] = useState<AnalyticsSummary>({
    visitas: 0,
    concierge_iniciado: 0,
    concierge_concluido: 0,
  })
  const [loading, setLoading] = useState(true)

  const load = async () => {
    const [{ data: leadsData }, { data: eventsData }] = await Promise.all([
      supabase
        .from("leads")
        .select("*")
        .eq("account_id", accountId)
        .order("criado_em", { ascending: false }),
      supabase
        .from("analytics_events")
        .select("tipo_evento")
        .eq("account_id", accountId),
    ])

    setLeads(leadsData ?? [])

    const counts = { visitas: 0, concierge_iniciado: 0, concierge_concluido: 0 }
    for (const ev of eventsData ?? []) {
      if (ev.tipo_evento === "visita") counts.visitas++
      if (ev.tipo_evento === "concierge_iniciado") counts.concierge_iniciado++
      if (ev.tipo_evento === "concierge_concluido") counts.concierge_concluido++
    }
    setSummary(counts)
    setLoading(false)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const updateStatus = async (id: string, status: Lead["status"]) => {
    await supabase.from("leads").update({ status }).eq("id", id)
    load()
  }

  const conclusionRate =
    summary.concierge_iniciado > 0
      ? Math.round(
          (summary.concierge_concluido / summary.concierge_iniciado) * 100
        )
      : 0

  if (loading) return <p className="text-sm text-neutral-500">Carregando...</p>

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-medium text-white">Analytics</h2>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <p className="text-2xl font-semibold text-white">
              {summary.visitas}
            </p>
            <p className="text-xs text-neutral-500">Visitas na bio</p>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <p className="text-2xl font-semibold text-white">
              {summary.concierge_iniciado}
            </p>
            <p className="text-xs text-neutral-500">Concierge iniciado</p>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <p className="text-2xl font-semibold text-white">
              {conclusionRate}%
            </p>
            <p className="text-xs text-neutral-500">Taxa de conclusão</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-medium text-white">
          Leads ({leads.length})
        </h2>
        <div className="mt-4 space-y-3">
          {leads.length === 0 ? (
            <p className="text-sm text-neutral-500">
              Nenhum lead capturado ainda. Compartilhe o link da sua bio pra
              começar a receber.
            </p>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-4"
              >
                <div>
                  <p className="font-medium text-white">
                    {lead.nome || "Sem nome"}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {lead.whatsapp || lead.email || "Sem contato"} ·{" "}
                    {new Date(lead.criado_em).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(lead.id, e.target.value as Lead["status"])
                  }
                  className={cn(
                    "rounded-full border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-white"
                  )}
                >
                  {(Object.keys(STATUS_LABEL) as Lead["status"][]).map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
