"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-border bg-card"
      >
        <div className="pointer-events-none absolute -right-10 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl" />

        <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div className="relative z-10">
            <h2 className="font-display text-4xl leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              ¿YA SABES QUÉ VAS A <span className="text-gradient-flame">PEDIR</span>?
            </h2>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Tu próxima hamburguesa favorita está a un clic.
            </p>
            <Button
              asChild
              size="lg"
              className="group mt-8 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 hover:bg-primary/90 active:scale-95"
            >
              <a href="#menu">
                Pedir ahora
                <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="relative z-10 mx-auto"
          >
            <Image
              src="/images/burger-bacon.png"
              alt="Hamburguesa Bacon lista para pedir"
              width={480}
              height={480}
              className="h-auto w-[280px] drop-shadow-2xl sm:w-[360px]"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
