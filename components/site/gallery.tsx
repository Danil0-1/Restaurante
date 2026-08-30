"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { GALLERY } from "@/lib/restaurant-data"
import { SectionHeading } from "@/components/site/section-heading"

// Tamaños variados para un mosaico moderno
const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:col-span-2",
  "",
  "",
]

export function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Galería"
        title={<>PARA <span className="text-gradient-flame">ABRIR EL APETITO</span></>}
        subtitle="Un vistazo a lo que te espera. Advertencia: te dará hambre."
      />

      <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4 lg:auto-rows-[220px]">
        {GALLERY.map((item, i) => (
          <motion.div
            key={item.image}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-3xl border border-border ${SPANS[i] ?? ""}`}
          >
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 translate-y-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {item.alt}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
