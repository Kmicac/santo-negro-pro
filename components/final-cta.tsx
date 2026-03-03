"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SNPLogo } from "@/components/snp-logo"

export function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contacto" className="py-24 px-4 relative overflow-hidden">
      {/* Large watermark logo in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
        <SNPLogo className="w-[500px] h-[500px]" variant="white" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <div className="flex justify-center mb-6">
          <SNPLogo className="w-14 h-14" variant="white" />
        </div>

        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-100 mb-6 tracking-tight"
          style={{ fontFamily: "var(--font-cal-sans)" }}
        >
          {"Listo para competir?"}
        </h2>
        <p className="text-lg sm:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          Vivi la experiencia Santo Negro. Inscribite, competi y deja tu marca.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="/eventos"
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-zinc-900 px-6 py-2.5 text-sm md:text-base font-medium text-zinc-100 transition-colors duration-200 hover:bg-zinc-800 hover:border-white hover:text-white"
          >
            Inscribirme Ahora
            <ArrowRight className="w-5 h-5" />
          </a>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-14 text-base font-medium border border-zinc-700 text-zinc-100 hover:bg-zinc-800 hover:border-zinc-700 bg-transparent"
          >
            Quiero Ser Partner / Sponsor
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#" className="text-sm text-zinc-500 hover:text-sky-400 transition-colors underline underline-offset-4">
            Quiero proponer una alianza solidaria con SNP
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
