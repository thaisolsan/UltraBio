import { HeroGeometric } from "@/components/ui/shape-landing-hero"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <div id="top">
      <HeroGeometric
        badge="SkyAgent"
        title1="Meet your AI Agent"
        title2="Streamline your Workflow"
        description="AI assistant designed to streamline your digital workflows and handle mundane tasks, so you can focus on what truly matters"
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="rounded-full bg-blue-600 text-white hover:bg-blue-700"
          >
            Try for Free
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="rounded-full text-white hover:bg-white/10 hover:text-white"
          >
            Log in
          </Button>
        </div>
      </HeroGeometric>
    </div>
  )
}
