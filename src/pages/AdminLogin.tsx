import { useState } from "react"
import { Link, useLocation } from "wouter"
import { ChevronLeft, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

export default function AdminLogin() {
  const { signIn, signOut } = useAuth()
  const [, setLocation] = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await signIn(email, password)
      const { data: isAdmin } = await supabase.rpc("is_current_user_admin")
      if (!isAdmin) {
        await signOut()
        setError("Este login é exclusivo para administradores da UltraBio.")
        return
      }
      setLocation("/admin")
    } catch (err) {
      console.error(err)
      setError("E-mail ou senha incorretos.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4">
      <Link
        href="/"
        className="absolute left-4 top-6 inline-flex items-center gap-1 text-sm text-neutral-400 hover:text-white sm:left-6"
      >
        <ChevronLeft className="h-4 w-4" />
        Voltar
      </Link>

      <div className="w-full max-w-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900">
          <ShieldCheck className="h-6 w-6 text-pink-400" />
        </div>
        <h1 className="text-center text-3xl font-medium text-white">
          Acesso administrativo
        </h1>
        <p className="mt-2 text-center text-sm text-neutral-400">
          Dashboard interna da UltraBio — restrito à equipe.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <Input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full rounded-full"
          >
            {submitting ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          É assinante da UltraBio?{" "}
          <Link href="/login" className="text-pink-400 hover:underline">
            Entrar como assinante
          </Link>
        </p>
      </div>
    </div>
  )
}
