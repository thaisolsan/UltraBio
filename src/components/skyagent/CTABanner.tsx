import { Button } from "@/components/ui/button"

export default function CTABanner() {
  return (
    <section className="px-4 py-16 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 px-8 py-20 text-center text-white">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Automate.
          <br />
          Simplify. Thrive
        </h2>
        <Button
          size="lg"
          className="mt-8 rounded-full bg-white text-blue-700 hover:bg-white/90"
        >
          Start Your 30-Day Free Trial Today
        </Button>
        <p className="mt-4 text-sm text-blue-100">
          Cancel anytime, no questions asked
        </p>
      </div>
    </section>
  )
}
