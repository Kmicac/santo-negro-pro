"use client"

import { motion, useInView } from "framer-motion"
import { ChevronDown, Languages } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { SNPLogo } from "@/components/snp-logo"

type LanguageCode = "es" | "en" | "pt"

const LANGUAGE_STORAGE_KEY = "snp_language"

const languageOptions: Array<{ code: LanguageCode; label: string }> = [
  { code: "es", label: "Espanol" },
  { code: "en", label: "English" },
  { code: "pt", label: "Portugues" },
]

const footerCopy: Record<
  LanguageCode,
  {
    description: string
    columns: { events: string; community: string; legal: string }
    links: { events: string[]; community: string[]; legal: string[] }
  }
> = {
  es: {
    description: "Eventos profesionales de Jiu-Jitsu y Grappling en Latinoamerica.",
    columns: {
      events: "Eventos",
      community: "Comunidad SNP",
      legal: "Legal",
    },
    links: {
      events: ["Agenda de Eventos", "Inscripciones", "Ranking", "Resultados"],
      community: ["Capacitacion / Reglas", "Partners & Sponsors", "Quienes Somos", "Contacto"],
      legal: ["Privacidad", "Terminos", "Reglamento"],
    },
  },
  en: {
    description: "Professional Jiu-Jitsu and Grappling events across Latin America.",
    columns: {
      events: "Events",
      community: "SNP Community",
      legal: "Legal",
    },
    links: {
      events: ["Event Schedule", "Registrations", "Ranking", "Results"],
      community: ["Training / Rules", "Partners & Sponsors", "About Us", "Contact"],
      legal: ["Privacy", "Terms", "Rulebook"],
    },
  },
  pt: {
    description: "Eventos profissionais de Jiu-Jitsu e Grappling na America Latina.",
    columns: {
      events: "Eventos",
      community: "Comunidade SNP",
      legal: "Legal",
    },
    links: {
      events: ["Agenda de Eventos", "Inscricoes", "Ranking", "Resultados"],
      community: ["Capacitacao / Regras", "Partners & Sponsors", "Quem Somos", "Contato"],
      legal: ["Privacidade", "Termos", "Regulamento"],
    },
  },
}

function detectLanguageByLocation(): LanguageCode {
  if (typeof window === "undefined") return "es"

  const rawLocales = [navigator.language, ...(navigator.languages ?? [])]
    .filter(Boolean)
    .map((locale) => locale.toLowerCase())

  if (rawLocales.some((locale) => locale.startsWith("pt"))) return "pt"
  if (rawLocales.some((locale) => locale.startsWith("en"))) return "en"

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone?.toLowerCase() ?? ""
  if (timezone.includes("sao_paulo") || timezone.includes("bahia") || timezone.includes("lisbon")) return "pt"
  if (
    timezone.includes("new_york") ||
    timezone.includes("chicago") ||
    timezone.includes("los_angeles") ||
    timezone.includes("london")
  ) {
    return "en"
  }

  return "es"
}

export function Footer() {
  const ref = useRef(null)
  const languageMenuRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [language, setLanguage] = useState<LanguageCode>("es")
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)

  const copy = footerCopy[language]
  const selectedLanguage = languageOptions.find((option) => option.code === language)?.label ?? "Espanol"
  const linkColumns = [
    { title: copy.columns.events, links: copy.links.events },
    { title: copy.columns.community, links: copy.links.community },
    { title: copy.columns.legal, links: copy.links.legal },
  ]

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null
    const initialLanguage =
      storedLanguage && languageOptions.some((option) => option.code === storedLanguage)
        ? storedLanguage
        : detectLanguageByLocation()

    setLanguage(initialLanguage)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!languageMenuRef.current) return
      if (!languageMenuRef.current.contains(event.target as Node)) {
        setIsLanguageMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [])

  return (
    <footer id="quienes-somos" ref={ref} className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-6 gap-8"
        >
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <SNPLogo className="w-10 h-10" variant="white" />
              <span className="font-semibold text-zinc-100 text-lg">Santo Negro Producciones</span>
            </a>
            <p className="text-sm text-zinc-500 mb-2">{copy.description}</p>
            <a href="mailto:contacto@santonegroproducciones.com.ar" className="text-sm text-zinc-500 hover:text-sky-400 transition-colors">
              contacto@santonegroproducciones.com.ar
            </a>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="text-zinc-500 hover:text-zinc-100 transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-zinc-100 transition-colors" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-zinc-100 transition-colors" aria-label="WhatsApp">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>

          </div>

          {/* Links */}
          {linkColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-zinc-100 mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1 md:justify-self-end">
            <div className="relative w-fit ml-auto" ref={languageMenuRef}>
              {isLanguageMenuOpen && (
                <div className="absolute bottom-[calc(100%+0.5rem)] right-0 w-44 rounded-xl border border-zinc-700 bg-zinc-900/95 p-1 shadow-xl backdrop-blur-sm z-20">
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => {
                        setLanguage(option.code)
                        setIsLanguageMenuOpen(false)
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        language === option.code ? "bg-sky-500/20 text-zinc-100" : "text-zinc-300 hover:bg-zinc-800"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                aria-expanded={isLanguageMenuOpen}
                onClick={() => setIsLanguageMenuOpen((open) => !open)}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                <Languages className="h-4 w-4 text-zinc-400" />
                <span>{selectedLanguage}</span>
                <ChevronDown className="h-4 w-4 text-zinc-500" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
