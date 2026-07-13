const STEPS = [
  {
    title: "Ask Your AI Agent Directly",
    description:
      "Type your request in plain language — no commands, no learning curve.",
  },
  {
    title: "Let SkyAgent Process It",
    description:
      "Your agent parses context, cross-references your tools, and plans the task.",
  },
  {
    title: "Receive Instant, Actionable Results",
    description: "Get a clear answer or a completed task, ready to use.",
  },
  {
    title: "Continuous Improvement",
    description:
      "SkyAgent learns from every interaction to get sharper over time.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Simple. Seamless. Smart.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Discover how SkyAgent transforms your commands into action in four
            easy steps.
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
