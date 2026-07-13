import { CheckCircle2, XCircle } from "lucide-react"

const BEFORE = [
  "Você joga tudo no link e torce.",
  "Dez, quinze, vinte opções competindo ao mesmo tempo",
  "O cliente não sabe por onde começar",
  "Não entende o que é pra ele, nem o que faz sentido agora",
  "Ele clica, se perde, não termina, ou simplesmente sai",
]

const AFTER = [
  "O sistema entende o momento e conduz.",
  "A pessoa responde 3 perguntas rápidas",
  "O sistema entende o momento dela em tempo real",
  "Mostra 1 recomendação certa, com explicação e CTA direto",
  "A jornada fica guiada e a conversão aumenta",
]

export default function WhySection() {
  return (
    <section id="why" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">O PROBLEMA</h2>
          <p className="mt-4 text-lg font-semibold">
            Mostrar tudo é o mesmo que não mostrar nada.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-ink-secondary">
            Quanto mais opções você empilha no link, mais o cliente trava. O
            Linkcommerce inverte isso. Ele conduz a decisão.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#FF9999] bg-[#FFE5E5] p-8">
            <div className="flex items-center gap-3">
              <XCircle className="h-7 w-7 shrink-0 text-[#FF4444]" />
              <h3 className="font-display text-xl font-bold">ANTES</h3>
            </div>
            <ul className="mt-6 space-y-3">
              {BEFORE.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink">
                  <span className="mt-0.5 shrink-0 font-bold text-[#FF4444]">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-neon bg-[#E5FFE5] p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 shrink-0 text-neon" />
              <h3 className="font-display text-xl font-bold">DEPOIS</h3>
            </div>
            <ul className="mt-6 space-y-3">
              {AFTER.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink">
                  <span className="mt-0.5 shrink-0 font-bold text-green-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-xl font-bold sm:text-2xl">
          Você para de mostrar opções e começa a{" "}
          <span className="text-neon">conduzir decisões</span>.
        </p>
      </div>
    </section>
  )
}
