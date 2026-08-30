"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { CATEGORIES } from "@/lib/restaurant-data"
import { SectionHeading } from "@/components/site/section-heading"

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Categorías"
        title={<>¿QUÉ SE TE <span className="text-gradient-flame">ANTOJA</span>?</>}
        subtitle="Explora todas nuestras categorías y encuentra tu antojo perfecto."
      />

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((cat, i) => (
          <motion.a
            key={cat.name}
            href="#menu"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={cat.image || "/placeholder.svg"}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              {/* brillo al hover */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2 p-4">
              <span className="text-2xl" aria-hidden="true">{cat.emoji}</span>
              <span className="font-display text-xl tracking-wide text-foreground">{cat.name}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
