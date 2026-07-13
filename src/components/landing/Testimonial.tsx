export default function Testimonial() {
  return (
    <section className="bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-black p-10 text-center shadow-sm">
        <p className="text-lg text-neutral-300 sm:text-xl">
          "Eu jogava vinte opções na bio e torcia. Agora o sistema conversa com a
          pessoa e já entrega a recomendação certa — os leads chegam mais quentes
          e eu paro de perder tempo explicando tudo de novo no WhatsApp."
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500/15 text-sm font-semibold text-pink-400">
            MA
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-white">
              Mariana Alves
            </p>
            <p className="text-xs text-neutral-400">Nutricionista</p>
          </div>
        </div>
      </div>
    </section>
  )
}
