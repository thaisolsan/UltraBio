import { useState } from "react"
import { Link, useLocation } from "wouter"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth"

export default function CriarConta() {
  const { signUp } = useAuth()
  const [, setLocation] = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [needsConfirmation, setNeedsConfirmation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 6) {
      setError("A senha precisa ter pelo menos 6 caracteres.")
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const activeImmediately = await signUp(email, password)
      setDone(true)
      if (activeImmediately) {
        window.setTimeout(() => setLocation("/painel"), 1200)
      } else {
        setNeedsConfirmation(true)
      }
    } catch (err) {
      console.error(err)
      setError("Não foi possível criar sua conta. Tenta de novo?")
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
        <h1 className="text-center text-3xl font-medium text-white">
          Criar conta
        </h1>
        <p className="mt-2 text-center text-sm text-neutral-400">
          Sua conta UltraBio isolada, pronta pra configurar sua bio
        </p>

        {done ? (
          <p className="mt-8 text-center text-sm text-pink-400">
            {needsConfirmation
              ? "Conta criada! Confira seu e-mail e clique no link de confirmação pra ativar o acesso."
              : "Conta criada! Redirecionando pro painel..."}
          </p>
        ) : (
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
              placeholder="Senha (mínimo 6 caracteres)"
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
              {submitting ? "Criando..." : "Criar conta"}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-neutral-400">
          Já tem conta?{" "}
          <Link href="/login" className="text-pink-400 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
