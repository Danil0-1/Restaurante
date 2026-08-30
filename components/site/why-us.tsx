"use client"

import { motion } from "framer-motion"
import { Flame, Beef, Zap, Heart } from "lucide-react"
import { SectionHeading } from "@/components/site/section-heading"

const FEATURES = [
  { icon: Flame, title: "Ingredientes frescos", text: "Seleccionamos productos frescos cada día para un sabor inigualable." },
  { icon: Beef, title: "Carne 100% de calidad", text: "Carne premium, jugosa y a la parrilla en su punto perfecto." },
  { icon: Zap, title: "Preparación rápida", text: "Tu pedido listo en minutos, siempre calientico y recién hecho." },
  { icon: Heart, title: "Hecho con pasión", text: "Cada hamburguesa se prepara con dedicación y mucho amor." },
]

export function WhyUs() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-gradient-to-b from-black/20 to-transparent">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nosotros"
          title={<>SOMOS <span className="text-gradient-flame">DIFERENTES</span></>}
          subtitle="Lo que nos hace únicos y por qué miles de clientes nos eligen."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-border bg-card p-6 text-center"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl tracking-wide text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
