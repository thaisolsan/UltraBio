import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

const FAQS = [
  {
    question: "O visitante sente que está respondendo um formulário?",
    answer:
      "Não é esse o objetivo. Sem numeração de pergunta, sem barra de progresso, com linguagem de conversa — a recomendação aparece como conclusão natural, não como resposta de um sistema.",
  },
  {
    question: "Como funciona a recomendação da IA?",
    answer:
      "O concierge coleta de 3 a 5 respostas rápidas, cruza com o seu catálogo e entrega 1 recomendação com o motivo em uma frase e um botão de compra ou redirecionamento direto.",
  },
  {
    question: "Meu nicho não está na lista — o que acontece?",
    answer:
      "Você usa o template genérico (nível, objetivo, dor que resolve) e cadastra normalmente. Ninguém trava por falta de nicho específico.",
  },
  {
    question: "Preciso de um CRM separado para gerenciar os leads?",
    answer:
      "Não. A dashboard unificada já reúne leads capturados, analytics de conversão e insights automáticos numa tela só.",
  },
  {
    question: "Tem período de teste ou garantia?",
    answer:
      "O plano Starter tem entrada promocional de R$29,90 no primeiro mês, e todo plano tem garantia incondicional de 7 dias — se não for pra você, devolvemos 100% sem burocracia.",
  },
  {
    question: "Dá pra ter agendamento integrado?",
    answer:
      "Ainda não nesta fase, mas o catálogo já foi desenhado prevendo isso — quando o agendamento entrar no roadmap, não vai exigir migrar seus dados.",
  },
]

export default function FAQ() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Respostas às dúvidas mais comuns sobre o Linkbio IA. Se não achar a
            sua aqui, é só chamar no suporte.
          </p>
        </div>

        <Accordion.Root type="single" collapsible className="mt-10 divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {FAQS.map((faq) => (
            <Accordion.Item key={faq.question} value={faq.question}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between py-5 text-left text-sm font-medium text-neutral-900">
                  {faq.question}
                  <ChevronDown className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-sm text-neutral-500 data-[state=open]:animate-[fade-in_0.2s_ease-out] data-[state=closed]:hidden">
                <p className="pb-5">{faq.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
