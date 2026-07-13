import { Link } from "wouter"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
      <p className="text-instagram-gradient text-6xl font-medium">404</p>
      <h1 className="text-2xl font-medium text-white">Página não encontrada</h1>
      <p className="text-neutral-400">O link que você acessou não existe.</p>
      <Link href="/">
        <Button className="mt-4 rounded-full">Voltar para o início</Button>
      </Link>
    </div>
  )
}
