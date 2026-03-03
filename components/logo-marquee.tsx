"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const logos = [
  { name: "IBJJF", src: "/logos/logo-ibjjf-brand.png", sizeClass: "h-14 sm:h-16" },
  {
    name: "ADCC",
    src: "/logos/logo-adcc-brand.png?v=20260225b",
    sizeClass: "h-[6.8rem] sm:h-[7.4rem]",
    itemClass: "sm:min-w-[330px]",
    imageClass: "scale-[1.1]",
  },
  { name: "AJP TOUR", src: "/logos/logo-ajp-brand.png", sizeClass: "h-14 sm:h-16" },
  { name: "LEGLOCK", src: "/logos/logo-leglock-brand.png", sizeClass: "h-14 sm:h-16" },
  {
    name: "BRAUS",
    src: "/logos/logo-braus-brand.png",
    sizeClass: "h-[4.8rem] sm:h-[5.8rem]",
  },
  {
    name: "CBJJE",
    src: "/logos/logo-cbjje-brand.png",
    sizeClass: "h-[4.2rem] sm:h-[5.2rem]",
  },
]

export function LogoMarquee() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const marqueeFade = "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)"

  return (
    <section id="comunidad" ref={ref} className="py-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium">Partners y organizaciones aliadas</p>
      </motion.div>

      <div
        className="relative mx-auto max-w-6xl overflow-hidden px-2 sm:px-4"
        style={{
          WebkitMaskImage: marqueeFade,
          maskImage: marqueeFade,
        }}
      >
        <div className="relative h-28">
          <div className="absolute inset-y-0 left-0 flex w-max animate-marquee">
            {logos.map((logo) => (
              <div
                key={`track-a-${logo.name}`}
                className={`group flex h-28 min-w-[240px] items-center justify-center px-7 sm:min-w-[280px] ${logo.itemClass ?? ""}`}
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={`${logo.sizeClass} ${logo.imageClass ?? ""} w-full object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100`}
                />
              </div>
            ))}
          </div>

          <div className="absolute inset-y-0 left-0 flex w-max animate-marquee-2" aria-hidden="true">
            {logos.map((logo) => (
              <div
                key={`track-b-${logo.name}`}
                className={`group flex h-28 min-w-[240px] items-center justify-center px-7 sm:min-w-[280px] ${logo.itemClass ?? ""}`}
              >
                <img
                  src={logo.src}
                  alt=""
                  className={`${logo.sizeClass} ${logo.imageClass ?? ""} w-full object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
