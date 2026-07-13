import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white px-4 pt-20 pb-16 font-geist sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-600 shadow-sm">
          ✦ Introducing custom automations
        </span>

        <h1 className="mt-6 text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
          Meet your AI Agent
          <br />
          Streamline your workflow
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base text-neutral-500 sm:text-lg">
          AI assistant designed to streamline your digital workflows and handle
          mundane tasks, so you can focus on what truly matters
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="rounded-full bg-blue-600 text-white hover:bg-blue-700"
          >
            Try for Free
          </Button>
          <Button variant="ghost" size="lg" className="rounded-full">
            Log in
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-5xl">
        <div className="absolute -inset-x-6 -inset-y-6 -z-10 bg-gradient-to-b from-blue-100 to-transparent blur-2xl" />
        <div className="flex aspect-video items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 shadow-xl">
          <button
            aria-label="Reproduzir demonstração"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-transform hover:scale-105"
          >
            <Play className="ml-1 h-6 w-6" fill="currentColor" />
          </button>
        </div>
      </div>
    </section>
  )
}
