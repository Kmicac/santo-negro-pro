"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SNPLogo } from "@/components/snp-logo"

const textRevealVariants = {
  hidden: { y: "100%" },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: i * 0.1,
    },
  }),
}

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">
      {/* Pure dark background with subtle radial glow */}
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(700px,150vw)] h-[min(700px,150vw)] bg-sky-950/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Large watermark logo centered behind content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.04, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          <SNPLogo className="w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[600px] lg:h-[600px]" variant="white" />
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        {/* Logo mark centered above headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-6 sm:mb-10"
        >
          <SNPLogo className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24" variant="white" />
        </motion.div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.02em] text-zinc-100 mb-4 sm:mb-6"

          style={{ fontFamily: "var(--font-cal-sans), sans-serif" }}
        >
          <span className="block overflow-hidden">
            <motion.span className="block" variants={textRevealVariants} initial="hidden" animate="visible" custom={0}>
              Santo Negro Producciones
            </motion.span>
          </span>
        </h1>

        {/* Subtitle matching the real site */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-1 sm:mb-2 leading-relaxed italic px-2"
        >
          Productora de eventos de BJJ & Grappling
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed italic px-2"
        >
          Hecho por luchadores, para luchadores
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-16 px-2"
        >
          <a
            href="#eventos"
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-zinc-900 px-6 py-2.5 text-sm md:text-base font-medium text-zinc-100 transition-colors duration-200 hover:bg-zinc-800 hover:border-white hover:text-white"
          >
            {"Proximos Eventos"}
            <ArrowRight className="w-4 h-4" />
          </a>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium border border-white/80 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 hover:border-white hover:text-white transition-colors duration-200 w-auto"
          >
            <a href="#partners">Partners & Sponsors</a>
          </Button>
        </motion.div>

        {/* ADCC Trials banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-zinc-900/80 border border-zinc-700 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-sky-400 pulse-glow shrink-0" />
            <span className="text-xs sm:text-sm text-zinc-200 font-medium">ADCC Trials &mdash; Inscripciones Abiertas</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
