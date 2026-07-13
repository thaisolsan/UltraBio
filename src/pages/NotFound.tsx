import { Link } from "wouter"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-display text-6xl font-black text-neon">404</p>
      <h1 className="font-display text-2xl font-bold">Página não encontrada</h1>
      <p className="text-ink-secondary">O link que você acessou não existe.</p>
      <Link href="/">
        <Button className="mt-4">Voltar para o início</Button>
      </Link>
    </div>
  )
}
