const STEPS = [
  {
    title: "Você escolhe seu nicho e cadastra o catálogo",
    description:
      "Produtos, serviços, mentorias ou conteúdos — com os campos certos pra sua área, já pré-configurados.",
  },
  {
    title: "O cliente conversa, sem sentir que é um formulário",
    description:
      "3 a 5 perguntas rápidas e fluidas, sem numeração de etapa, sem barra de progresso.",
  },
  {
    title: "A IA cruza tudo e recomenda",
    description:
      "Analisa as respostas, atravessa seu catálogo e revela o item exato — com motivo e CTA direto.",
  },
  {
    title: "Você acompanha tudo numa dashboard só",
    description:
      "Leads, analytics e insights automáticos, sem precisar abrir um CRM separado.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="bg-black px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Quatro passos. Uma máquina de conversão.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Do cadastro do catálogo até o lead capturado, sem fricção em nenhuma
            etapa.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          <ol className="space-y-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-sm font-medium text-neutral-400">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium text-white">{step.title}</h3>
                  <p className="mt-1 text-sm text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="aspect-square rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-900 to-black" />
        </div>
      </div>
    </section>
  )
}
