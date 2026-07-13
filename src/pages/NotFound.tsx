import { Link } from "wouter"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-medium text-blue-600">404</p>
      <h1 className="text-2xl font-medium text-neutral-900">Página não encontrada</h1>
      <p className="text-neutral-500">O link que você acessou não existe.</p>
      <Link href="/">
        <Button className="mt-4 rounded-full bg-blue-600 text-white hover:bg-blue-700">
          Voltar para o início
        </Button>
      </Link>
    </div>
  )
}
