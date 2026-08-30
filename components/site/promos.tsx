"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/site/section-heading"
import { PROMOS, formatPrice } from "@/lib/restaurant-data"

export function Promos() {
  return (
    <section id="promos" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Promociones"
          title={<>PROMOS QUE NO PUEDES <span className="text-gradient-flame">DEJAR PASAR</span></>}
          subtitle="Aprovecha nuestras ofertas y disfruta más por menos."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PROMOS.map((promo, i) => (
            <motion.article
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border"
            >
              <Image
                src={promo.image || "/placeholder.svg"}
                alt={promo.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                {promo.badge}
              </span>

              <div className="relative p-6">
                <h3 className="font-display text-3xl tracking-wide text-white">{promo.title}</h3>
                <p className="mt-1 text-white/80">{promo.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">{formatPrice(promo.price)}</span>
                  <Button asChild className="group/btn rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                    <a href="#menu">
                      Pedir
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
