const METRICS = [
  { value: "R$ 0 MI", label: "GERADOS" },
  { value: "+0 MI", label: "IMPACTOS" },
  { value: "+0", label: "CLIENTES" },
]

export default function DeveloperSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-secondary">
          Desenvolvido por quem sabe criar conteúdo e sabe vender
        </p>

        <div className="mt-8 rounded-2xl border border-border-subtle bg-white p-12 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-neon to-green-300">
            <span className="font-display text-2xl font-bold text-ink">LV</span>
          </div>

          <h3 className="mt-6 font-display text-3xl font-bold">Letícia Vaz Tech</h3>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-extrabold text-neon sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-secondary">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
