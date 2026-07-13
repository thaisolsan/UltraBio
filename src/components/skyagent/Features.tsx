import { BarChart3, MessageSquare, Sparkles, Zap } from "lucide-react"

export default function Features() {
  return (
    <section id="features" className="px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Empower Your Workflow with AI
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Ask your AI Agent for real-time collaboration, seamless integrations,
            and actionable insights to streamline your operations.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex flex-col gap-2">
              <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2 text-sm text-white">
                I need help scheduling a team meeting that works for everyone. Any
                suggestions for finding an optimal time slot?
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Real-time AI Collaboration
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Experience real-time assistance. Ask your AI Agent to coordinate
              tasks, answer questions, and maintain team alignment.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex h-24 items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                1,234
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">
                Seamless Integrations
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Unite your favorite tools for effortless connectivity. Boost
              productivity through interconnected workflows.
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
                Instant Insight Reporting
              </h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Transform raw data into actionable insights in seconds. Empower
              remote decisions with real-time, always-learning intelligence.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex h-24 items-center justify-center">
              <Sparkles className="h-14 w-14 text-blue-600" />
            </div>
            <div className="mt-6 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h3 className="font-medium text-neutral-900">Smart Automation</h3>
            </div>
            <p className="mt-2 text-sm text-neutral-500">
              Set it, forget it. Your AI Agent tackles repetitive tasks so you can
              focus on strategy, innovation, and growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
