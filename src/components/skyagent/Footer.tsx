const COLUMNS = [
  {
    title: "Company",
    links: ["About", "Contact", "Blog", "Story"],
  },
  {
    title: "Products",
    links: ["Company", "Product", "Press", "More"],
  },
  {
    title: "Resources",
    links: ["Press", "Careers", "Newsletters", "More"],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-4 py-16 font-geist sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-sm font-bold text-white">
                S
              </span>
              <span className="text-base font-semibold text-neutral-900">
                SkyAgent
              </span>
            </div>
            <p className="mt-3 text-sm text-neutral-500">
              AI assistant designed to streamline your digital workflows and
              handle mundane tasks, so you can focus on what truly matters.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-neutral-900">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-500 transition-colors hover:text-blue-600"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-8 text-center text-xs text-neutral-400">
          © 2026 SkyAgent. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
