"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SNPLogo } from "@/components/snp-logo"

const navItems = [
  { label: "Eventos", href: "#eventos" },
  { label: "Capacitaciones / Reglas", href: "/capacitacion/reglas" },
  { label: "Comunidad SNP", href: "#comunidad" },
  { label: "Quienes Somos", href: "#quienes-somos" },
  { label: "Contactos", href: "#contacto" },
]

export function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-5xl"
    >
      <nav
        ref={navRef}
        className="relative flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-full bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 shadow-lg"
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0">
          <SNPLogo className="w-6 h-6 sm:w-7 sm:h-7" variant="white" />
          <span className="font-semibold text-zinc-100 text-xs sm:text-sm leading-none">SNP</span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden xl:flex items-center gap-0.5 relative">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="relative px-3 xl:px-4 py-2 text-xs xl:text-sm text-zinc-400 hover:text-zinc-100 transition-colors whitespace-nowrap"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {hoveredIndex === index && (
                <motion.div
                  layoutId="navbar-hover"
                  className="absolute inset-0 bg-zinc-800 rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden xl:flex items-center shrink-0">
          <Button
            size="sm"
            asChild
            className="bg-sky-500 text-zinc-950 hover:bg-sky-400 rounded-full px-4 text-xs xl:text-sm shadow-lg shadow-sky-950/60"
          >
            <a href="/eventos">Inscribirme</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden p-2 text-zinc-400 hover:text-zinc-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 p-3 sm:p-4 rounded-2xl bg-zinc-900/95 backdrop-blur-md border border-zinc-800"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-3 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <hr className="border-zinc-800 my-2" />
            <Button asChild className="bg-sky-500 text-zinc-950 hover:bg-sky-400 rounded-full shadow-lg shadow-sky-950/60">
              <a href="/eventos">Inscribirme</a>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
