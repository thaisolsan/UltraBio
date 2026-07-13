const NICHES = [
  "Advocacia",
  "Nutrição",
  "Criador de Conteúdo",
  "Empreendedorismo Digital",
  "Design",
  "Personal Trainer",
  "Terapia",
  "Fotografia",
]

export default function LogoMarquee() {
  return (
    <section className="border-y border-neutral-200 bg-white py-12">
      <p className="text-center text-xs font-medium uppercase tracking-wide text-neutral-400">
        Um template de nicho pronto pra cada área
      </p>

      <div
        className="group relative mt-8 flex overflow-hidden [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        style={{ gap: "var(--gap)" }}
      >
        {[0, 1].map((dupe) => (
          <div
            key={dupe}
            className="flex shrink-0 animate-marquee items-center [gap:var(--gap)] group-hover:[animation-play-state:paused]"
            aria-hidden={dupe === 1}
          >
            {NICHES.map((niche) => (
              <span
                key={niche}
                className="whitespace-nowrap text-lg font-semibold text-neutral-300"
              >
                {niche}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
