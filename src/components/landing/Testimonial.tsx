export default function Testimonial() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-sm">
        <p className="text-lg text-neutral-700 sm:text-xl">
          "Eu jogava vinte opções na bio e torcia. Agora o sistema conversa com a
          pessoa e já entrega a recomendação certa — os leads chegam mais quentes
          e eu paro de perder tempo explicando tudo de novo no WhatsApp."
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            MA
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-neutral-900">
              Mariana Alves
            </p>
            <p className="text-xs text-neutral-500">Nutricionista</p>
          </div>
        </div>
      </div>
    </section>
  )
}
