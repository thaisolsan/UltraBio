const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "CTO, InnovateTech",
    quote:
      "SkyAgent's rapid AI development lets us build features faster than ever.",
  },
  {
    name: "Samantha Lee",
    role: "Marketing Director, NextGen Solutions",
    quote:
      "As a marketer, I never expected to build a full site myself. SkyAgent made it possible in an afternoon.",
  },
  {
    name: "Raj Patel",
    role: "Founder & CEO, StartUp Grid",
    quote:
      "The AI-driven analytics from SkyAgent have transformed our decision-making process.",
  },
  {
    name: "Emily Chen",
    role: "Product Manager, Digital Wave",
    quote:
      "Implementing SkyAgent's customer prediction model was surprisingly quick.",
  },
  {
    name: "Michael Brown",
    role: "Data Scientist, FinTech Innovations",
    quote: "SkyAgent's AI tools streamlined our creative process, engineering a real competitive advantage.",
  },
  {
    name: "Linda Wu",
    role: "VP Operations, LogiChain Solutions",
    quote: "As a startup, we need to move fast and stay ahead. SkyAgent gives us that edge.",
  },
  {
    name: "Carlos Gomez",
    role: "Head R&D, EcoInnovate",
    quote:
      "Implementing AI-driven models significantly improved our sustainability efforts.",
  },
  {
    name: "Aisha Khan",
    role: "CMO, Fashion Forward",
    quote:
      "#PoweredBySkyAgent market analysis AI has transformed how we approach fashion trends.",
  },
  {
    name: "Tom Chen",
    role: "Director IT, HealthTech Solutions",
    quote:
      "Leveraging AI for our patient care systems has boosted outcomes for our clients.",
  },
  {
    name: "Sofia Patel",
    role: "CEO, EduTech Innovations",
    quote:
      "Implementing AI-driven learning platforms significantly improved outcomes for our students.",
  },
  {
    name: "Jake Morrison",
    role: "CTO, SecureNet Tech",
    quote:
      "With AI-powered security systems, our data protection levels are unmatched.",
  },
  {
    name: "Nadia Ali",
    role: "Product Manager, Creative Solutions",
    quote:
      "Integrating AI has streamlined our creative process, enhancing both efficiency and innovation.",
  },
  {
    name: "Omar Farooq",
    role: "Founder, Startup Hub",
    quote:
      "The AI-driven analytics from SkyAgent have transformed how we support our startups.",
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
}

export default function TestimonialsGrid() {
  return (
    <section className="bg-neutral-50 px-4 py-24 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl">
            Empower Your Workflow with AI
          </h2>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="mb-4 break-inside-avoid rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <p className="text-sm text-neutral-600">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                  {initials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900">{t.name}</p>
                  <p className="text-xs text-neutral-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
