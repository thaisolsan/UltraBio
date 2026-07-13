import { useEffect, useState } from "react"
import { Link } from "wouter"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"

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
  signups_total: number
  signups_by_plan: Record<string, number>
  signups_by_status: Record<string, number>
  recent_signups: {
    name: string
    email: string
    plan: string
    billing_cycle: string
    coupon: string | null
    status: string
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

export default function Admin() {
  const { user, loading: authLoading, signOut } = useAuth()
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [forbidden, setForbidden] = useState(false)

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setLoading(false)
      return
    }
    supabase.rpc("admin_get_metrics").then(({ data, error }) => {
      if (error) {
        setForbidden(true)
      } else {
        setMetrics(data as AdminMetrics)
      }
      setLoading(false)
    })
  }, [user, authLoading])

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
        <Link href="/login">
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

        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-neutral-400">
            Funil de aquisição
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Card label="Iniciaram o demo" value={metrics.demo_leads_total} />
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
