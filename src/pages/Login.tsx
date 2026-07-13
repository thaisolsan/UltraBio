import { useState } from "react"
import { Link, useLocation } from "wouter"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

export default function Login() {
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
      if (isAdmin) {
        await signOut()
        setError(
          "Este e-mail é de administrador da UltraBio. Use a página de login do administrador."
        )
        return
      }
      setLocation("/painel")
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
        <h1 className="text-center text-3xl font-medium text-white">Entrar</h1>
        <p className="mt-2 text-center text-sm text-neutral-400">
          Acesse o painel da sua conta UltraBio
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
          Ainda não tem conta?{" "}
          <Link href="/criar-conta" className="text-pink-400 hover:underline">
            Criar conta
          </Link>
        </p>
        <p className="mt-2 text-center text-xs text-neutral-600">
          É administrador da UltraBio?{" "}
          <Link href="/loginadmin" className="text-neutral-400 hover:underline">
            Entrar como admin
          </Link>
        </p>
      </div>
    </div>
  )
}
