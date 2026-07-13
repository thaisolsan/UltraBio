import { Button } from "@/components/ui/button"

export default function CTABanner() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 px-8 py-20 text-center text-white">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Pare de mostrar opções.
          <br />
          Comece a conduzir decisões.
        </h2>
        <Button
          size="lg"
          className="mt-8 rounded-full bg-white text-blue-700 hover:bg-white/90"
        >
          Criar minha bio por R$29,90
        </Button>
        <p className="mt-4 text-sm text-blue-100">
          Garantia incondicional de 7 dias, sem burocracia
        </p>
      </div>
    </section>
  )
}
