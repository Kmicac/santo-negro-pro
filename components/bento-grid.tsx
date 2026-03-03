"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Camera, Trophy, Handshake, BookOpen, Users, Radio, BarChart3 } from "lucide-react"
import { SNPLogo } from "@/components/snp-logo"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

const events = [
  {
    id: "adcc-trials-rio-de-janeiro",
    title: "ADCC Trials Rio de Janeiro",
    date: "14 Marzo 2026",
    location: "Rio de Janeiro, Brasil",
    image: "/events/highlights/event-adcc-trials-rio.jpg",
    fallbackImage: "/events/highlights/event-adcc-trials-rio.jpg",
    slug: "adcc-trials-rio-de-janeiro",
    cta: "Inscripciones abiertas",
  },
  {
    id: "adcc-trials-indaiatuba",
    title: "ADCC Trials Indaiatuba",
    date: "21 Marzo 2026",
    location: "Indaiatuba, Brasil",
    image: "/events/highlights/event-adcc-trials-indaiatuba.jpg",
    fallbackImage: "/events/highlights/event-adcc-trials-rio.jpg",
    slug: "adcc-trials-indaiatuba",
    cta: "Inscripciones abiertas",
  },
  {
    id: "ajp-tour-chile-2026",
    title: "AJP Tour Chile 2026",
    date: "16 Mayo 2026",
    location: "Santiago de Chile",
    image: "/events/highlights/event-ajp-santiago.jpg",
    fallbackImage: "/events/highlights/event-ajp-santiago.jpg",
    slug: "ajp-tour-chile-2026",
    cta: "Inscripciones abiertas",
  },
  {
    id: "ajp-tour-argentina-2026",
    title: "AJP Tour Argentina 2026",
    date: "05 Septiembre 2026",
    location: "Buenos Aires, Argentina",
    image: "/events/highlights/event-ajp-buenos-aires.jpg",
    fallbackImage: "/events/highlights/event-ajp-buenos-aires.jpg",
    slug: "ajp-tour-argentina-2026",
    cta: "Inscripciones abiertas",
  },
]

const stats = [
  { value: "+1800", label: "Atletas registrados", icon: Users },
  { value: "+30", label: "Academias", icon: Trophy },
  { value: "En vivo", label: "Transmision", icon: Radio },
  { value: "Oficial", label: "Ranking", icon: BarChart3 },
]

const strategicCards = [
  {
    icon: Camera,
    title: "Produccion Profesional",
    description: "Cobertura audiovisual, streaming, fotografia y highlight reels.",
  },
  {
    icon: Trophy,
    title: "Sistema de Ranking",
    description: "Seguimiento de atletas, categorias y desempeno oficial.",
  },
  {
    icon: Handshake,
    title: "Sponsors & Partners",
    description: "Marcas que apoyan el crecimiento del Jiu-Jitsu regional.",
  },
  {
    icon: BookOpen,
    title: "Reglamento & Capacitacion",
    description: "Reglas oficiales y formacion para competidores y arbitros.",
  },
]

type EventCardData = {
  id: string
  title: string
  date: string
  location: string
  image: string
  fallbackImage: string
  slug: string
  cta: string
}

function ExpandableEventsRow({ events }: { events: EventCardData[] }) {
  const [activeId, setActiveId] = useState<string | null>(events[0]?.id ?? null)

  return (
    <div className="flex w-full flex-col gap-4 sm:h-[31rem] sm:flex-row sm:overflow-hidden">
      {events.map((event) => {
        const isActive = activeId === event.id

        return (
          <motion.article
            key={event.id}
            variants={itemVariants}
            onMouseEnter={() => setActiveId(event.id)}
            onClick={() => setActiveId(event.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setActiveId(event.id)
              }
            }}
            role="button"
            tabIndex={0}
            className={cn(
              "group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-transparent bg-transparent transition-all duration-300 ease-out will-change-transform sm:min-w-0 sm:h-full",
              isActive
                ? "sm:basis-[58%] sm:opacity-100 sm:shadow-[0_14px_28px_rgba(0,0,0,0.32)]"
                : "sm:basis-[14%] sm:opacity-70 sm:hover:opacity-100",
            )}
          >
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-2xl transition-all duration-300 ease-out",
                isActive ? "h-80 sm:h-[72%]" : "h-56 sm:h-[66%]",
              )}
            >
              <img
                src={event.image}
                alt={event.title}
                onError={(e) => {
                  const target = e.currentTarget
                  if (target.dataset.fallbackApplied === "true") return
                  target.src = event.fallbackImage
                  target.dataset.fallbackApplied = "true"
                }}
                className={cn(
                  "h-full w-full transition-all duration-300 ease-out",
                  isActive ? "object-cover scale-100 brightness-105" : "object-cover scale-[1.03] brightness-95",
                )}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute top-3 right-3 opacity-60 transition-opacity duration-300 sm:group-hover:opacity-90">
                <SNPLogo className="w-5 h-5" variant="white" />
              </div>
            </div>

            <div
              className={cn(
                "flex flex-1 flex-col gap-1 px-2 pb-2 pt-2 transition-all duration-300 ease-out sm:px-3 sm:pb-3 sm:pt-2.5",
                isActive ? "translate-y-0 opacity-100" : "opacity-85 sm:text-xs",
              )}
            >
              <p className="text-[11px] text-zinc-400">
                {event.date} | {event.location}
              </p>
              <h3 className={cn("font-semibold text-zinc-50", isActive ? "text-base md:text-lg" : "text-sm")}>{event.title}</h3>

              <a
                href={`/eventos/${event.slug}`}
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "mt-2 inline-flex w-fit items-center rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                  isActive
                    ? "border-zinc-600 bg-zinc-900/90 text-zinc-100 hover:border-zinc-300"
                    : "border-zinc-700 bg-zinc-900/70 text-zinc-300",
                )}
              >
                {event.cta}
              </a>
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="eventos" className="py-16 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center p-1.5">
              <SNPLogo className="w-full h-full" variant="white" />
            </div>
          </div>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-100 mb-3 sm:mb-4 text-balance px-2"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Eventos disenados para competir
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto px-2">
            Produccion profesional, organizacion estructurada y experiencia de alto nivel para atletas y academias.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          <ExpandableEventsRow events={events} />

          {/* Stats Bar - Full Width */}
          <motion.div
            variants={itemVariants}
            className="p-4 sm:p-6 rounded-2xl bg-zinc-900 border border-zinc-800"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="flex items-center gap-2.5 sm:gap-3">
                    <div className="p-1.5 sm:p-2 rounded-lg bg-sky-500/10 shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-400" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-lg sm:text-xl font-bold text-zinc-100">{stat.value}</div>
                      <div className="text-[11px] sm:text-xs text-zinc-500 truncate">{stat.label}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <div id="capacitaciones-reglas" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Strategic Cards - Second Row - 2x2 grid on all sizes */}
            {strategicCards.map((card) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.title}
                  variants={itemVariants}
                  className="group relative p-4 sm:p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-800 w-fit mb-3 sm:mb-4 group-hover:bg-sky-500/10 transition-colors">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-sky-400 transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-100 mb-1.5 sm:mb-2">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400">{card.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
