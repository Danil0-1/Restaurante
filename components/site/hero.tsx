"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RESTAURANT_NAME } from "@/lib/restaurant-data"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      {/* glows de fondo */}
      <div className="pointer-events-none absolute -left-24 top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 lg:px-8">
        {/* Izquierda */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
          <motion.div variants={item} className="mb-5 inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-sm text-foreground/80">
            <span className="flex items-center gap-0.5 text-amber-glow">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            +2.000 clientes felices
          </motion.div>

          <motion.h1 variants={item} className="font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            EL SABOR QUE <span className="text-gradient-flame">NO PUEDES</span> RESISTIR
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Hamburguesas jugosas hechas con carne 100% de calidad, ingredientes
            frescos y ese toque que te hará volver. Bienvenido a {RESTAURANT_NAME}.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="group rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 hover:bg-primary/90 active:scale-95">
              <a href="#menu">
                Ver menú
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-border bg-transparent px-7 text-base font-semibold text-foreground transition-transform hover:scale-105 hover:bg-muted active:scale-95">
              <a href="#promos">Hacer pedido</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Derecha */}
        <div className="relative z-10 flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute inset-0 scale-90 rounded-full bg-primary/25 blur-3xl" />
            <Image
              src="/images/hero-burger.png"
              alt="Hamburguesa premium con papas fritas"
              width={620}
              height={620}
              priority
              className="relative h-auto w-[320px] drop-shadow-2xl sm:w-[440px] lg:w-[560px]"
            />
          </motion.div>

          {/* decorativos flotantes */}
          <motion.div
            animate={{ y: [0, 14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute left-2 top-6 rounded-2xl glass px-4 py-3 text-sm font-semibold shadow-xl sm:left-6"
          >
            🔥 Recién hecha
          </motion.div>
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-8 right-0 rounded-2xl glass px-4 py-3 text-sm font-semibold shadow-xl sm:right-4"
          >
            <span className="text-gradient-flame">100%</span> carne premium
          </motion.div>
        </div>
      </div>
    </section>
  )
}
