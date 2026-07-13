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
    <section id="how" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Quatro passos. Uma máquina de conversão.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Do cadastro do catálogo até o lead capturado, sem fricção em nenhuma
            etapa.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          <ol className="space-y-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-sm font-medium text-neutral-500">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium text-neutral-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="aspect-square rounded-2xl border border-neutral-200 bg-neutral-100" />
        </div>
      </div>
    </section>
  )
}
