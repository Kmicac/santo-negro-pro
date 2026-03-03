"use client"

import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { SectionNav } from "@/components/section-nav"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Activity, HeartPulse, Instagram, ShieldCheck, Siren, University, Users } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const sectionReveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  viewport: { once: false, amount: 0.35 },
}

const rulesCards = [
  {
    id: "ibjjf",
    title: "IBJJF",
    subtitle: "Reglas oficiales y criterios de competencia",
    image: "/logos/logo-ibjjf-brand.png",
    href: "/capacitacion/reglas/ibjjf",
  },
  {
    id: "ajp",
    title: "AJP",
    subtitle: "Sistema reglamentario y lineamientos tecnicos",
    image: "/logos/logo-ajp-brand.png",
    href: "/capacitacion/reglas/ajp",
  },
  {
    id: "adcc",
    title: "ADCC",
    subtitle: "Normativa de grappling y formatos de evento",
    image: "/logos/logo-adcc-brand.png?v=20260225",
    href: "/capacitacion/reglas/adcc",
  },
  {
    id: "cbjje",
    title: "CBJJE",
    subtitle: "Actualizaciones, categorias y protocolos",
    image: "/logos/logo-cbjje-brand.png",
    href: "/capacitacion/reglas/cbjje",
  },
]

export default function CapacitacionReglasPage() {
  return (
    <SmoothScroll>
      <div className="flex min-h-screen flex-col bg-[#050506] text-zinc-100">
        <Navbar />

        <main className="relative flex-1 pt-24 md:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.16)_1px,_transparent_0)] bg-[length:18px_18px] opacity-25" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
            <div className="h-56 w-[min(980px,95vw)] rounded-[999px] bg-zinc-300/12 blur-3xl" />
          </div>

          <div className="relative z-30 mx-auto -mt-[2.2rem] w-[calc(100%-1rem)] max-w-5xl sm:-mt-[2.45rem] sm:w-[calc(100%-2rem)]">
            <div className="sticky top-[3.55rem] sm:top-[4.5rem]">
              <SectionNav />
            </div>
          </div>

          <section id="tatami-seguro" className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-40 px-4 pb-20 pt-8 sm:pt-12">
            <motion.div
              initial={sectionReveal.initial}
              whileInView={sectionReveal.whileInView}
              transition={sectionReveal.transition}
              viewport={sectionReveal.viewport}
              className="mx-auto w-full max-w-5xl"
            >
              <div className="mx-auto max-w-3xl text-center">
                <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">Tatami Seguro</h1>

                <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                  &quot;Tatami Seguro&quot; es una capacitacion en primeros auxilios, RCP, uso del DEA y manejo inicial de lesiones, pensada
                  para y por practicantes de artes marciales. Con aval de la Universidad Nacional de Cordoba y en el marco del
                  Programa Deporte, Salud y Sociedad, esta propuesta ya formo a mas de 250 practicantes, profesores y arbitros en
                  Argentina y Chile, con una altisima tasa de satisfaccion.
                </p>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-5">
                  <HeartPulse className="h-5 w-5 text-sky-400" />
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">Primeros Auxilios + RCP</h3>
                  <p className="mt-2 text-sm text-zinc-400">Actuacion inmediata y protocolos claros para situaciones criticas.</p>
                </article>
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-5">
                  <Activity className="h-5 w-5 text-sky-400" />
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">Uso del DEA</h3>
                  <p className="mt-2 text-sm text-zinc-400">Entrenamiento practico con simuladores y escenarios reales.</p>
                </article>
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-5">
                  <ShieldCheck className="h-5 w-5 text-sky-400" />
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">Manejo de Lesiones</h3>
                  <p className="mt-2 text-sm text-zinc-400">Sincopes, estrangulamientos, fracturas, luxaciones y mas.</p>
                </article>
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-5">
                  <University className="h-5 w-5 text-sky-400" />
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">Respaldo Universitario</h3>
                  <p className="mt-2 text-sm text-zinc-400">Base cientifica y enfoque social con aval institucional.</p>
                </article>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <article className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-6">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    La formacion combina teoria interactiva, practica con simuladores y situaciones reales, poniendo el foco en el
                    rol clave que tiene la persona que interviene en los primeros minutos tras una emergencia. En especial, frente
                    a un paro cardiorrespiratorio, donde actuar durante el llamado &quot;minuto de oro&quot; puede marcar la diferencia
                    entre la vida y la muerte.
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &quot;Tatami Seguro&quot; brinda herramientas claras, actualizadas y basadas en evidencia para actuar con seguridad ante
                    sincope, estrangulamientos, fracturas, luxaciones y otros eventos frecuentes en la practica y competencia.
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    Con base cientifica, sentido social y respaldo universitario, Tatami Seguro es mas que una capacitacion: es un
                    compromiso con la vida y el cuidado dentro del tatami.
                  </p>
                </article>

                <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-zinc-950/90 px-3 py-1 text-xs text-zinc-100">
                    <Siren className="h-3.5 w-3.5 text-amber-300" />
                    Minuto de oro
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-zinc-50">Actuar bien en los primeros minutos salva vidas</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Entrenamos decisiones practicas para responder con calma, seguridad y criterio profesional en momentos criticos
                    dentro y fuera del tatami.
                  </p>

                  <div className="mt-6 flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-950/80 p-3">
                    <Users className="h-4 w-4 text-zinc-300" />
                    <span className="text-sm text-zinc-200">+250 practicantes, profesores y arbitros capacitados</span>
                  </div>
                </aside>
              </div>

              <div className="mt-10 text-center">
                <a
                  href="https://www.instagram.com/tatamiseguro/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                >
                  <Instagram className="h-4 w-4" />
                  Segui a Tatami Seguro
                </a>
              </div>
            </motion.div>
          </section>

          <section id="reglas" className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-40 px-4 pb-20 pt-4">
            <motion.div
              initial={sectionReveal.initial}
              whileInView={sectionReveal.whileInView}
              transition={sectionReveal.transition}
              viewport={sectionReveal.viewport}
              className="mx-auto w-full max-w-5xl text-center"
            >
              <h2 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">Reglas</h2>
              <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Esta seccion centralizara reglamentos tecnicos, criterios de arbitraje, seguridad y protocolos de competencia.
                Estamos preparando una guia clara y estructurada para atletas, coaches y academias.
              </p>

              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
                {rulesCards.map((card) => (
                  <Link
                    key={card.id}
                    href={card.href}
                    className="group rounded-3xl border border-zinc-700/80 bg-zinc-900/85 p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-zinc-500 hover:bg-zinc-900"
                  >
                    <div
                      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 ${
                        card.id === "adcc" ? "h-40" : "h-32"
                      }`}
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className={
                          card.id === "adcc"
                            ? "object-contain p-0 transition duration-300 group-hover:scale-110 scale-[1.65]"
                            : "object-contain p-4 transition duration-300 group-hover:scale-105"
                        }
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-zinc-100">{card.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{card.subtitle}</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          </section>

          <section id="curso-arbitraje" className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-40 px-4 pb-24 pt-4">
            <motion.div
              initial={sectionReveal.initial}
              whileInView={sectionReveal.whileInView}
              transition={sectionReveal.transition}
              viewport={sectionReveal.viewport}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">Curso de Arbitraje</h2>
              <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Aqui vamos a publicar fechas, niveles y contenidos del curso para formacion de arbitros SNP, con enfoque practico
                y estandar profesional para eventos nacionales e internacionales.
              </p>
            </motion.div>
          </section>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScroll>
  )
}
