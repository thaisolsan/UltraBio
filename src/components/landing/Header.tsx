import { useState } from "react"
import { Link } from "wouter"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/tracking"

const NAV_LINKS = [
  { label: "Como funciona", href: "#how" },
  { label: "Nichos", href: "#niches" },
  { label: "Demo", href: "#demo" },
  { label: "Planos", href: "#pricing" },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="bg-instagram-gradient flex h-7 w-7 items-center justify-center rounded-md text-sm font-bold text-white">
            U
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            UltraBio
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm text-neutral-300 transition-colors hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Entrar
            </Button>
          </Link>
          <Link href="/cadastro">
            <Button
              size="sm"
              className="rounded-full"
              onClick={() => trackEvent("cta_click", "/", "header_quero_vender")}
            >
              Quero vender com a UltraBio
            </Button>
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black px-4 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-md px-2 py-3 text-left text-base text-neutral-300 hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <Link href="/login">
            <Button variant="ghost" className="mt-4 w-full justify-center">
              Entrar
            </Button>
          </Link>
          <Link href="/cadastro">
            <Button className="mt-2 w-full justify-center rounded-full">
              Quero vender com a UltraBio
            </Button>
          </Link>
        </div>
      )}
    </header>
  )
}
