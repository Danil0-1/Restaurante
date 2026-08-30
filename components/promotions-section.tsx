"use client"

import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { promotions } from "@/lib/restaurant-config"
import { withBasePath } from "@/lib/base-path"

export function PromotionsSection() {
  // Si no hay promociones configuradas, la sección no se renderiza en absoluto.
  if (!promotions || promotions.length === 0) {
    return null
  }

  return (
    <section id="promociones" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">Ofertas del jardín</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
              Promociones
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {promotions.map((promo, i) => (
            <Reveal key={promo.id} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={withBasePath(promo.image) || "/placeholder.svg"}
                    alt={promo.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                    Promo
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold">{promo.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{promo.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-lg font-bold text-gold">{promo.price}</span>
                    <span className="text-xs text-muted-foreground">{promo.date}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
