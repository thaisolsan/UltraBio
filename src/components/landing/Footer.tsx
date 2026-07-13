const COLUMNS = [
  {
    title: "Produto",
    links: ["Como funciona", "Nichos", "Planos"],
  },
  {
    title: "Empresa",
    links: ["Sobre", "Blog", "Contato"],
  },
  {
    title: "Suporte",
    links: ["Central de ajuda", "WhatsApp", "E-mail"],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-instagram-gradient text-sm font-bold text-white">
                U
              </span>
              <span className="text-base font-semibold text-white">
                UltraBio
              </span>
            </div>
            <p className="mt-3 text-sm text-neutral-400">
              O link na bio que entende seu cliente e recomenda o produto
              certo — com concierge de IA e catálogo adaptado ao seu nicho.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 transition-colors hover:text-pink-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-neutral-400">
          © 2026 UltraBio. Garantia incondicional de 7 dias. Todos os
          direitos reservados.
        </div>
      </div>
    </footer>
  )
}
