import { useSearch, Link } from "wouter"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Checkout() {
  const search = useSearch()
  const params = new URLSearchParams(search)
  const signupId = params.get("signup")

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
      <div className="bg-instagram-gradient flex h-14 w-14 items-center justify-center rounded-full">
        <CheckCircle2 className="h-7 w-7 text-white" />
      </div>
      <h1 className="text-2xl font-medium text-white">
        Cadastro enviado com sucesso!
      </h1>
      <p className="max-w-sm text-neutral-400">
        Recebemos seus dados e o plano escolhido. A equipe da UltraBio vai
        entrar em contato pelo WhatsApp ou e-mail em breve para confirmar tudo
        e finalizar sua assinatura.
      </p>
      {signupId && (
        <p className="text-xs text-neutral-600">Referência: {signupId}</p>
      )}
      <Link href="/">
        <Button className="mt-4 rounded-full">Voltar para o início</Button>
      </Link>
    </div>
  )
}
