import { useCallback, useEffect, useState } from "react"
import { useLocation } from "wouter"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { cn } from "@/lib/utils"
import type { Account, Niche } from "@/lib/types"
import NicheSelector from "@/components/painel/NicheSelector"
import ContaTab from "@/components/painel/ContaTab"
import CatalogTab from "@/components/painel/CatalogTab"
import BioEditorTab from "@/components/painel/BioEditorTab"
import ConciergeTab from "@/components/painel/ConciergeTab"
import LeadsTab from "@/components/painel/LeadsTab"

const TABS = [
  { key: "conta", label: "Conta" },
  { key: "catalogo", label: "Catálogo" },
  { key: "bio", label: "Editor da bio" },
  { key: "concierge", label: "Concierge" },
  { key: "leads", label: "Leads & Analytics" },
] as const

type TabKey = (typeof TABS)[number]["key"]

export default function Painel() {
  const { user, signOut } = useAuth()
  const [, setLocation] = useLocation()
  const [account, setAccount] = useState<Account | null>(null)
  const [niche, setNiche] = useState<Niche | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<TabKey>("conta")

  const loadAccount = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from("accounts")
      .select("*")
      .eq("owner_id", user.id)
      .single()
    setAccount(data)

    if (data?.niche_id) {
      const { data: nicheData } = await supabase
        .from("niches")
        .select("*")
        .eq("id", data.niche_id)
        .single()
      setNiche(nicheData)
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    loadAccount()
  }, [loadAccount])

  const handleLogout = async () => {
    await signOut()
    setLocation("/")
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-sm text-neutral-500">Carregando...</p>
      </div>
    )
  }

  if (!account) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-sm text-neutral-500">
          Não encontramos sua conta. Fale com o suporte.
        </p>
      </div>
    )
  }

  if (!account.acesso_liberado) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
        <div className="bg-instagram-gradient flex h-14 w-14 items-center justify-center rounded-full">
          <LogOut className="h-7 w-7 rotate-180 text-white" />
        </div>
        <h1 className="text-2xl font-medium text-white">
          Aguardando aprovação
        </h1>
        <p className="max-w-sm text-neutral-400">
          Sua conta foi criada, mas o acesso ao painel é liberado assim que a
          equipe da UltraBio confirmar seu pagamento. Fique de olho no
          WhatsApp!
        </p>
        <Button variant="ghost" onClick={handleLogout}>
          Sair
        </Button>
      </div>
    )
  }

  if (!account.niche_id) {
    return (
      <NicheSelector
        accountId={account.id}
        onSelected={loadAccount}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <p className="font-medium text-white">
              {account.nome_negocio || "Sua conta UltraBio"}
            </p>
            <p className="text-xs text-neutral-500">{user?.email}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5">
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <nav className="mx-auto mt-4 flex max-w-5xl gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                tab === t.key
                  ? "bg-instagram-gradient text-white"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {tab === "conta" && (
          <ContaTab account={account} onUpdated={loadAccount} niche={niche} />
        )}
        {tab === "catalogo" && (
          <CatalogTab accountId={account.id} plano={account.plano} niche={niche} />
        )}
        {tab === "bio" && (
          <BioEditorTab accountId={account.id} subdominio={account.subdominio} />
        )}
        {tab === "concierge" && (
          <ConciergeTab accountId={account.id} niche={niche} />
        )}
        {tab === "leads" && <LeadsTab accountId={account.id} />}
      </main>
    </div>
  )
}
