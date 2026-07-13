import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

const FAQS = [
  {
    question: "What is an AI Agent?",
    answer:
      "An AI Agent is a software assistant that understands natural language requests and takes action on your behalf — scheduling, research, reporting, and more.",
  },
  {
    question: "How does SkyAgent work?",
    answer:
      "You describe what you need in plain language. SkyAgent parses the request, connects to your tools, and returns a completed task or a clear answer.",
  },
  {
    question: "How secure is my data?",
    answer:
      "All data is encrypted in transit and at rest. Access is scoped per workspace, and you control what tools SkyAgent can reach.",
  },
  {
    question: "Can I integrate my existing tools?",
    answer:
      "Yes. SkyAgent connects to the tools you already use through native integrations and an open API.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes — every plan starts free, and paid plans include a 30-day trial with no credit card required.",
  },
  {
    question: "How does SkyAgent save me time?",
    answer:
      "By automating repetitive, mundane tasks and surfacing insights instantly, so your team can focus on higher-value work.",
  },
]

export default function FAQ() {
  return (
    <section className="px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Answers to common questions about SkyAgent and its features. If you
            have any other questions, don't hesitate to contact us.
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
