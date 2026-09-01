"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, UtensilsCrossed } from "lucide-react"
import { restaurantConfig } from "@/lib/restaurant-config"
import { withBasePath } from "@/lib/base-path"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section id="inicio" ref={ref} className="relative grain-overlay overflow-hidden">
      {/* Resplandor cálido de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #e8752a 0%, transparent 70%)" }}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-36 lg:grid-cols-2 lg:items-center lg:gap-6">
        <motion.div style={{ y: textY }} className="relative z-10 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
            {restaurantConfig.name}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-cream sm:text-6xl md:text-7xl"
          >
            EL SABOR QUE <span className="text-primary">SE REBELA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground lg:mx-0 md:text-lg"
          >
            Descubre hamburguesas, perros, papas rebeldes, maíces y bebidas preparados para disfrutar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              VER MENÚ
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 bg-transparent px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-gold/10"
            >
              PEDIR AHORA
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative z-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Halo detrás de la hamburguesa */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full opacity-40 blur-2xl"
              style={{ background: "radial-gradient(circle, #c0261f 0%, transparent 65%)" }}
            />
            <motion.img
              src={withBasePath("/food/hero-burger.png")}
<<<<<<< HEAD
              alt="Hamburguesa doble de La Brasa Rebelde con carne al carbón, cheddar y pan brioche"
=======
              alt="Hamburguesa doble de La Brasa Rebelde con carne a la brasa, cheddar y pan artesanal"
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
              className="relative w-[78vw] max-w-md drop-shadow-2xl md:w-full"
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
