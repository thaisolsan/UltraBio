import { useCallback, useEffect, useState } from "react"
import { Link } from "wouter"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PendingAccount {
  id: string
  nome_negocio: string | null
  plano: string | null
  criado_em: string
  email: string
}

interface Subscriber {
  id: string
  nome_negocio: string | null
  email: string
  plano: string | null
  status_assinatura: string
  acesso_liberado: boolean
  ciclo_pagamento: "mensal" | "anual" | null
  ultimo_pagamento_em: string | null
  proximo_vencimento_em: string | null
  criado_em: string
}

interface AdminMetrics {
  total_accounts: number
  published_accounts: number
  accounts_by_plan: Record<string, number>
  accounts_by_status: Record<string, number>
  accounts_by_niche: Record<string, number>
  total_catalog_items: number
  total_bio_blocks: number
  total_real_leads: number
  demo_leads_total: number
  demo_leads_clicked: number
  demo_leads_by_niche: Record<string, number>
  demo_leads_by_origem: Record<string, number>
  signups_total: number
  signups_by_plan: Record<string, number>
  signups_by_status: Record<string, number>
  signups_by_origem: Record<string, number>
  site_page_views: number
  site_unique_sessions: number
  site_demo_started: number
  site_demo_cta_clicked: number
  site_signup_started: number
  site_signup_completed: number
  top_cta_clicks: Record<string, number>
  site_events_by_utm_source: Record<string, number>
  pending_approval_accounts: PendingAccount[]
  all_subscribers: Subscriber[]
  recent_signups: {
    name: string
    email: string
    plan: string
    billing_cycle: string
    coupon: string | null
    status: string
    origem: string | null
    created_at: string
  }[]
  recent_accounts: {
    nome_negocio: string | null
    subdominio: string | null
    plano: string | null
    status_assinatura: string
    criado_em: string
  }[]
}

function Card({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="text-xs text-neutral-500">{label}</p>
    </div>
  )
}

function Breakdown({
  title,
  data,
}: {
  title: string
  data: Record<string, number>
}) {
  const entries = Object.entries(data)
  const total = entries.reduce((sum, [, v]) => sum + v, 0) || 1
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <p className="mb-3 text-sm font-medium text-white">{title}</p>
      <div className="space-y-2">
        {entries.length === 0 ? (
          <p className="text-xs text-neutral-500">Sem dados ainda.</p>
        ) : (
          entries
            .sort((a, b) => b[1] - a[1])
            .map(([key, value]) => (
              <div key={key}>
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span>{key}</span>
                  <span>{value}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-neutral-800">
                  <div
                    className="bg-instagram-gradient h-1.5 rounded-full"
                    style={{ width: `${(value / total) * 100}%` }}
                  />
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  )
}

function SubscriberRow({
  subscriber,
  onToggleAccess,
  onSaveBilling,
  toggling,
  saving,
}: {
  subscriber: Subscriber
  onToggleAccess: (id: string, next: boolean) => void
  onSaveBilling: (
    id: string,
    ciclo: string,
    ultimoPagamento: string,
    proximoVencimento: string
  ) => void
  toggling: boolean
  saving: boolean
}) {
  const [ciclo, setCiclo] = useState(subscriber.ciclo_pagamento ?? "")
  const [ultimoPagamento, setUltimoPagamento] = useState(
    subscriber.ultimo_pagamento_em ?? ""
  )
  const [proximoVencimento, setProximoVencimento] = useState(
    subscriber.proximo_vencimento_em ?? ""
  )

  const today = new Date().toISOString().slice(0, 10)
  const overdue =
    subscriber.acesso_liberado &&
    subscriber.proximo_vencimento_em &&
    subscriber.proximo_vencimento_em < today

  const dirty =
    ciclo !== (subscriber.ciclo_pagamento ?? "") ||
    ultimoPagamento !== (subscriber.ultimo_pagamento_em ?? "") ||
    proximoVencimento !== (subscriber.proximo_vencimento_em ?? "")

  return (
    <div className="grid grid-cols-1 gap-3 border-b border-neutral-800 py-3 last:border-0 sm:grid-cols-[1.4fr_0.9fr_0.9fr_0.9fr_0.9fr_auto] sm:items-center">
      <div>
        <p className="text-sm text-neutral-200">
          {subscriber.nome_negocio || "Sem nome"}
        </p>
        <p className="text-xs text-neutral-500">{subscriber.email}</p>
        <p className="text-xs text-neutral-500">
          {subscriber.plano ?? "sem plano"}
        </p>
      </div>

      <select
        value={ciclo}
        onChange={(e) => setCiclo(e.target.value)}
        className="rounded-lg border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-xs text-neutral-200"
      >
        <option value="">Ciclo —</option>
        <option value="mensal">Mensal</option>
        <option value="anual">Anual</option>
      </select>

      <div>
        <label className="block text-[10px] text-neutral-500">
          Último pagamento
        </label>
        <input
          type="date"
          value={ultimoPagamento}
          onChange={(e) => setUltimoPagamento(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-xs text-neutral-200"
        />
      </div>

      <div>
        <label className="block text-[10px] text-neutral-500">
          Próximo vencimento
        </label>
        <input
          type="date"
          value={proximoVencimento}
          onChange={(e) => setProximoVencimento(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-xs text-neutral-200"
        />
      </div>

      <div>
        <span
          className={cn(
            "rounded-full px-2 py-1 text-[10px] font-medium",
            subscriber.acesso_liberado
              ? overdue
                ? "bg-amber-500/20 text-amber-400"
                : "bg-emerald-500/20 text-emerald-400"
              : "bg-neutral-800 text-neutral-400"
          )}
        >
          {subscriber.acesso_liberado
            ? overdue
              ? "Ativo · vencido"
              : "Ativo"
            : "Desativado"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs"
          disabled={!dirty || saving}
          onClick={() =>
            onSaveBilling(subscriber.id, ciclo, ultimoPagamento, proximoVencimento)
          }
        >
          {saving ? "Salvando..." : "Salvar"}
        </Button>
        <Button
          size="sm"
          variant={subscriber.acesso_liberado ? "outline" : "default"}
          className={cn(
            "rounded-full text-xs",
            subscriber.acesso_liberado &&
              "border-red-500/50 text-red-400 hover:border-red-500 hover:bg-red-500/10"
          )}
          disabled={toggling}
          onClick={() =>
            onToggleAccess(subscriber.id, !subscriber.acesso_liberado)
          }
        >
          {toggling
            ? "..."
            : subscriber.acesso_liberado
              ? "Desativar"
              : "Ativar"}
        </Button>
      </div>
    </div>
  )
}

export default function Admin() {
  const { user, loading: authLoading, signOut } = useAuth()
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [forbidden, setForbidden] = useState(false)
  const [approving, setApproving] = useState<string | null>(null)
  const [togglingId, setTogglingId] = useState<string | null>(null)
  const [savingId, setSavingId] = useState<string | null>(null)

  const load = useCallback(() => {
    supabase.rpc("admin_get_metrics").then(({ data, error }) => {
      if (error) {
        setForbidden(true)
      } else {
        setMetrics(data as AdminMetrics)
      }
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setLoading(false)
      return
    }
    load()
  }, [user, authLoading, load])

  const handleApprove = async (accountId: string) => {
    setApproving(accountId)
    const { error } = await supabase.rpc("admin_approve_account", {
      p_account_id: accountId,
      p_approved: true,
    })
    if (error) console.error("Falha ao aprovar conta:", error)
    setApproving(null)
    load()
  }

  const handleToggleAccess = async (accountId: string, next: boolean) => {
    setTogglingId(accountId)
    const { error } = await supabase.rpc("admin_approve_account", {
      p_account_id: accountId,
      p_approved: next,
    })
    if (error) console.error("Falha ao alterar acesso:", error)
    setTogglingId(null)
    load()
  }

  const handleSaveBilling = async (
    accountId: string,
    ciclo: string,
    ultimoPagamento: string,
    proximoVencimento: string
  ) => {
    setSavingId(accountId)
    const { error } = await supabase.rpc("admin_update_subscription", {
      p_account_id: accountId,
      p_ciclo_pagamento: ciclo || null,
      p_ultimo_pagamento_em: ultimoPagamento || null,
      p_proximo_vencimento_em: proximoVencimento || null,
    })
    if (error) console.error("Falha ao salvar cobrança:", error)
    setSavingId(null)
    load()
  }

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-sm text-neutral-500">Carregando...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
        <p className="text-neutral-400">
          Faça login com uma conta de administrador pra ver esta página.
        </p>
        <Link href="/loginadmin">
          <Button className="rounded-full">Entrar</Button>
        </Link>
      </div>
    )
  }

  if (forbidden || !metrics) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
        <p className="text-neutral-400">
          {user.email} não tem acesso à dashboard interna.
        </p>
        <Button variant="ghost" onClick={() => signOut()}>
          Sair
        </Button>
      </div>
    )
  }

  const demoConversion =
    metrics.demo_leads_total > 0
      ? Math.round((metrics.demo_leads_clicked / metrics.demo_leads_total) * 100)
      : 0

  const signupToAccountRate =
    metrics.signups_total > 0
      ? Math.round((metrics.total_accounts / metrics.signups_total) * 100)
      : 0

  const siteToDemoRate =
    metrics.site_unique_sessions > 0
      ? Math.round((metrics.site_demo_started / metrics.site_unique_sessions) * 100)
      : 0

  return (
    <div className="min-h-screen bg-black px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-medium text-white">
            Dashboard interna — UltraBio
          </h1>
          <Button variant="ghost" size="sm" onClick={() => signOut()}>
            Sair
          </Button>
        </div>

        {metrics.pending_approval_accounts.length > 0 && (
          <div className="mt-8 rounded-2xl border border-pink-500/30 bg-neutral-900 p-4">
            <p className="mb-3 text-sm font-medium text-white">
              Aguardando aprovação de acesso ({metrics.pending_approval_accounts.length})
            </p>
            <div className="space-y-2">
              {metrics.pending_approval_accounts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-950 p-3 text-xs"
                >
                  <div>
                    <p className="text-neutral-200">
                      {p.nome_negocio || "Sem nome"} · {p.email}
                    </p>
                    <p className="text-neutral-500">
                      {p.plano ?? "sem plano"} ·{" "}
                      {new Date(p.criado_em).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="rounded-full"
                    disabled={approving === p.id}
                    onClick={() => handleApprove(p.id)}
                  >
                    {approving === p.id ? "Aprovando..." : "Aprovar acesso"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <p className="mb-1 text-sm font-medium text-white">
            Assinantes ({metrics.all_subscribers.length})
          </p>
          <p className="mb-4 text-xs text-neutral-500">
            Plano, ciclo de cobrança, último pagamento e próximo vencimento de
            cada assinante. Use "Desativar" pra suspender o acesso de quem
            não pagou.
          </p>
          <div className="hidden gap-3 border-b border-neutral-800 pb-2 text-[10px] text-neutral-500 sm:grid sm:grid-cols-[1.4fr_0.9fr_0.9fr_0.9fr_0.9fr_auto]">
            <span>Assinante</span>
            <span>Ciclo</span>
            <span>Pagamento</span>
            <span>Vencimento</span>
            <span>Status</span>
            <span>Ações</span>
          </div>
          {metrics.all_subscribers.length === 0 ? (
            <p className="pt-3 text-xs text-neutral-500">
              Nenhum assinante ainda.
            </p>
          ) : (
            metrics.all_subscribers.map((s) => (
              <SubscriberRow
                key={s.id}
                subscriber={s}
                onToggleAccess={handleToggleAccess}
                onSaveBilling={handleSaveBilling}
                toggling={togglingId === s.id}
                saving={savingId === s.id}
              />
            ))
          )}
        </div>

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Funil completo do site
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <Card label="Visitas (sessões)" value={metrics.site_unique_sessions} />
            <Card label="Page views" value={metrics.site_page_views} />
            <Card
              label="Iniciaram o demo"
              value={`${metrics.site_demo_started} (${siteToDemoRate}%)`}
            />
            <Card label="Clicaram assinar no demo" value={metrics.site_demo_cta_clicked} />
            <Card label="Iniciaram cadastro" value={metrics.site_signup_started} />
            <Card label="Concluíram cadastro" value={metrics.site_signup_completed} />
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Funil de aquisição (dados de lead)
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Card label="Demo com dados capturados" value={metrics.demo_leads_total} />
            <Card
              label="Clicaram em assinar"
              value={`${metrics.demo_leads_clicked} (${demoConversion}%)`}
            />
            <Card label="Cadastros (signups)" value={metrics.signups_total} />
            <Card
              label="Contas criadas"
              value={`${metrics.total_accounts} (${signupToAccountRate}%)`}
            />
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Uso do produto
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Card label="Contas publicadas" value={metrics.published_accounts} />
            <Card label="Itens de catálogo" value={metrics.total_catalog_items} />
            <Card label="Blocos de bio" value={metrics.total_bio_blocks} />
            <Card label="Leads reais capturados" value={metrics.total_real_leads} />
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Breakdown title="Contas por plano" data={metrics.accounts_by_plan} />
          <Breakdown
            title="Contas por status"
            data={metrics.accounts_by_status}
          />
          <Breakdown title="Contas por nicho" data={metrics.accounts_by_niche} />
          <Breakdown
            title="Cadastros por plano"
            data={metrics.signups_by_plan}
          />
          <Breakdown
            title="Cadastros por status"
            data={metrics.signups_by_status}
          />
          <Breakdown
            title="Demo por nicho (interesse)"
            data={metrics.demo_leads_by_niche}
          />
        </div>

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-neutral-400">
            De onde vêm os leads
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Breakdown
              title="Origem — demo"
              data={metrics.demo_leads_by_origem}
            />
            <Breakdown
              title="Origem — cadastros"
              data={metrics.signups_by_origem}
            />
            <Breakdown
              title="UTM source (sessões)"
              data={metrics.site_events_by_utm_source}
            />
          </div>
        </div>

        <div className="mt-8">
          <Breakdown
            title="Botões mais clicados no site"
            data={metrics.top_cta_clicks}
          />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <p className="mb-3 text-sm font-medium text-white">
              Últimos cadastros
            </p>
            <div className="space-y-2">
              {metrics.recent_signups.length === 0 ? (
                <p className="text-xs text-neutral-500">Nenhum ainda.</p>
              ) : (
                metrics.recent_signups.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b border-neutral-800 pb-2 text-xs last:border-0"
                  >
                    <div>
                      <p className="text-neutral-200">{s.name}</p>
                      <p className="text-neutral-500">
                        {s.plan} · {s.billing_cycle}
                        {s.coupon ? ` · ${s.coupon}` : ""}
                        {s.origem ? ` · ${s.origem}` : ""}
                      </p>
                    </div>
                    <span className="rounded-full bg-neutral-800 px-2 py-0.5 text-neutral-300">
                      {s.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
            <p className="mb-3 text-sm font-medium text-white">
              Últimas contas criadas
            </p>
            <div className="space-y-2">
              {metrics.recent_accounts.length === 0 ? (
                <p className="text-xs text-neutral-500">Nenhuma ainda.</p>
              ) : (
                metrics.recent_accounts.map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b border-neutral-800 pb-2 text-xs last:border-0"
                  >
                    <div>
                      <p className="text-neutral-200">
                        {a.nome_negocio || "Sem nome"}
                      </p>
                      <p className="text-neutral-500">
                        {a.subdominio ? `/bio/${a.subdominio}` : "não publicada"}
                        {a.plano ? ` · ${a.plano}` : ""}
                      </p>
                    </div>
                    <span className="rounded-full bg-neutral-800 px-2 py-0.5 text-neutral-300">
                      {a.status_assinatura}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
