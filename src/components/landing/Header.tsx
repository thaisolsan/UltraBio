import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { label: "Como funciona", href: "#how" },
  { label: "Nichos", href: "#niches" },
  { label: "Planos", href: "#pricing" },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-sm font-bold text-white">
            L
          </span>
          <span className="text-base font-semibold tracking-tight">
            Linkbio IA
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            Entrar
          </Button>
          <Button
            size="sm"
            className="rounded-full bg-blue-600 text-white hover:bg-blue-700"
          >
            Criar minha bio
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-md px-2 py-3 text-left text-base text-neutral-700 hover:bg-neutral-100"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <Button variant="ghost" className="mt-4 w-full justify-center">
            Entrar
          </Button>
          <Button className="mt-2 w-full justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700">
            Criar minha bio
          </Button>
        </div>
      )}
    </header>
  )
}
