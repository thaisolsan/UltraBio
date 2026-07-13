import { useSearch, Link } from "wouter"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Checkout() {
  const search = useSearch()
  const params = new URLSearchParams(search)
  const signupId = params.get("signup")

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-center">
      <div className="bg-instagram-gradient flex h-14 w-14 items-center justify-center rounded-full">
        <Clock className="h-7 w-7 text-white" />
      </div>
      <h1 className="text-2xl font-medium text-white">
        Cadastro recebido!
      </h1>
      <p className="max-w-sm text-neutral-400">
        Seus dados foram salvos com sucesso. O pagamento (via AbacatePay) está
        sendo finalizado — em instantes você recebe o link de pagamento por
        WhatsApp e e-mail.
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
