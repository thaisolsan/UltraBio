import { useEffect, useState } from "react"
import { useLocation } from "wouter"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

interface Account {
  id: string
  nome_negocio: string | null
  subdominio: string | null
  plano: string | null
  status_assinatura: string
  criado_em: string
}

export default function Painel() {
  const { user, signOut } = useAuth()
  const [, setLocation] = useLocation()
  const [account, setAccount] = useState<Account | null>(null)
  const [loadingAccount, setLoadingAccount] = useState(true)

  useEffect(() => {
    if (!user) return
    supabase
      .from("accounts")
      .select("id, nome_negocio, subdominio, plano, status_assinatura, criado_em")
      .eq("owner_id", user.id)
      .single()
      .then(({ data }) => {
        setAccount(data)
        setLoadingAccount(false)
      })
  }, [user])

  const handleLogout = async () => {
    await signOut()
    setLocation("/")
  }

  return (
    <div className="min-h-screen bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-white">
              Bem-vindo(a) à UltraBio
            </h1>
            <p className="mt-1 text-sm text-neutral-400">{user?.email}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="gap-1.5"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <div className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          {loadingAccount ? (
            <p className="text-sm text-neutral-500">Carregando sua conta...</p>
          ) : account ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  Status
                </p>
                <p className="mt-1 font-medium text-white capitalize">
                  {account.status_assinatura}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  Plano
                </p>
                <p className="mt-1 font-medium text-white">
                  {account.plano ?? "Nenhum plano ativo ainda"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  Subdomínio
                </p>
                <p className="mt-1 font-medium text-white">
                  {account.subdominio ?? "Ainda não configurado"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  Conta criada em
                </p>
                <p className="mt-1 font-medium text-white">
                  {new Date(account.criado_em).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              Não encontramos sua conta. Fale com o suporte.
            </p>
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-neutral-800 p-6 text-center">
          <p className="text-sm text-neutral-500">
            Editor de bio, catálogo, concierge e dashboard de leads chegam nas
            próximas fases. Por enquanto, sua conta já está criada e isolada
            com segurança.
          </p>
        </div>
      </div>
    </div>
  )
}
