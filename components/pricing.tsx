"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const brandCards = [
  {
    kind: "Partner",
    name: "Braus",
    image: "/sponsors/partner-braus-hd.png",
    imagePosition: "50% 50%",
    href: "https://ar.brausfight.com/",
  },
  {
    kind: "Sponsor",
    name: "Leg Lock",
    image: "/sponsors/sponsor-leg-lock.webp",
    imagePosition: "50% 50%",
    href: "https://leglockstorex.mitiendanube.com/",
  },
]

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="partners" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Partners & Sponsors
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Marcas que impulsan el crecimiento de la escena competitiva junto a SNP.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto flex flex-col gap-6"
        >
          {brandCards.map((card, index) => (
            <motion.a
              key={card.name}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group cursor-pointer rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-lg transition duration-300 hover:-translate-y-1 hover:border-sky-500/60 hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.name}
                  style={{ objectPosition: card.imagePosition }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/45 via-zinc-950/10 to-transparent pointer-events-none z-10" />

                <div className="absolute top-4 left-4 inline-flex w-fit items-center rounded-full border border-zinc-700 bg-zinc-950/70 px-2 py-0.5 text-[11px] text-zinc-200 backdrop-blur-sm z-20">
                  {card.kind}
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                  <h3 className="text-lg sm:text-xl font-semibold text-zinc-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                    {card.name}
                  </h3>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
