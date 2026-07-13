import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Free",
    priceMonthly: 0,
    priceYearly: 0,
    description: "Perfect for individual users",
    cta: "Start Free",
    highlighted: false,
    features: ["Custom domain", "SEO-optimizations"],
  },
  {
    name: "Startup",
    priceMonthly: 12,
    priceYearly: 10,
    description: "Ideal for professionals and small teams",
    cta: "Upgrade to Pro",
    highlighted: true,
    badge: "Popular",
    features: [
      "Custom domain",
      "SEO-optimizations",
      "Auto-generated API docs",
      "Built-in components library",
      "E-commerce integration",
      "User authentication system",
      "Multi-language support",
      "Real-time collaboration tools",
    ],
  },
  {
    name: "Enterprise",
    priceMonthly: 24,
    priceYearly: 20,
    description: "Best for large teams and enterprise-level organizations",
    cta: "Contact Sales",
    highlighted: false,
    features: [
      "Custom domain",
      "SEO-optimizations",
      "Auto-generated API docs",
      "Built-in components library",
      "Real-time collaboration tools",
    ],
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Pricing that scales with you
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-500">
            Whichever plan you pick, it's free until you love your docs. That's
            our promise.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            className={cn(
              "text-sm",
              !yearly ? "font-medium text-neutral-900" : "text-neutral-400"
            )}
          >
            Monthly
          </span>
          <button
            role="switch"
            aria-checked={yearly}
            onClick={() => setYearly((v) => !v)}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors",
              yearly ? "bg-blue-600" : "bg-neutral-300"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                yearly && "translate-x-5"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm",
              yearly ? "font-medium text-neutral-900" : "text-neutral-400"
            )}
          >
            Yearly
          </span>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            -20%
          </span>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border border-neutral-200 bg-white p-8",
                plan.highlighted && "border-blue-600 shadow-lg lg:scale-105"
              )}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">
                  {plan.badge}
                </span>
              )}

              <h3 className="font-medium text-neutral-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-neutral-500">{plan.description}</p>

              <p className="mt-6 text-4xl font-medium text-neutral-900">
                ${yearly ? plan.priceYearly : plan.priceMonthly}
                <span className="text-base font-normal text-neutral-400">
                  /month
                </span>
              </p>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-neutral-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "mt-8 w-full justify-center rounded-full",
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-neutral-900 text-white hover:bg-neutral-800"
                )}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
