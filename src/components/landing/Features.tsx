import { LayoutGrid, MessageSquare, BarChart3, Layers } from "lucide-react"

export default function Features() {
  return (
    <section id="features" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Tudo que sua bio precisa, numa conta só
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Vitrine editável, concierge com IA, catálogo por nicho e dashboard —
            sem precisar de quatro ferramentas diferentes.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex flex-col gap-2">
              <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2 text-sm text-white">
                Entendi. E hoje, o que mais pesa pra você?
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Concierge com IA invisível
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Sem "pergunta 1 de 3", sem barra de progresso. O visitante conversa
              por segundos e recebe 1 recomendação com motivo e CTA de compra.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex h-24 items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white">
                <LayoutGrid className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Bio e vitrine editáveis
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Blocos arrastáveis (texto, produto, link, imagem, vídeo, destaque),
              tema e cores customizáveis, subdomínio próprio.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex h-24 items-end justify-center gap-2 px-4">
              {[40, 65, 45, 80, 60, 95].map((h, i) => (
                <div
                  key={i}
                  className="w-6 rounded-t bg-blue-600/70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Dashboard unificada
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Leads, analytics e insights numa tela só — sem navegar entre um CRM,
              uma ferramenta de métricas e uma planilha.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex h-24 items-center justify-center">
              <LayoutGrid className="h-14 w-14 text-blue-600" />
            </div>
            <div className="mt-6 flex items-center gap-2">
              <LayoutGrid className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Catálogo por nicho
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Cadastre produtos, serviços, mentorias e conteúdos com os campos
              certos pra sua área — o formulário se adapta ao seu nicho.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
