"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { TESTIMONIALS } from "@/lib/restaurant-data"
import { SectionHeading } from "@/components/site/section-heading"

export function Testimonials() {
  return (
    <section className="bg-gradient-to-b from-transparent to-black/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title={<>LO QUE DICEN NUESTROS <span className="text-gradient-flame">CLIENTES</span></>}
          subtitle="Miles de personas ya viven la experiencia. Estos son algunos."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col rounded-3xl border border-border bg-card p-6"
            >
              <Quote className="h-8 w-8 text-primary/40" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">"{t.comment}"</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <span className="flex items-center gap-0.5 text-amber-glow">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
