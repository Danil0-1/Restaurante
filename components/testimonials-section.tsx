"use client"

import { Star } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { testimonials } from "@/lib/restaurant-config"

export function TestimonialsSection() {
  return (
    <section className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">Lo que dicen</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
              Testimonios
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <div className="mb-3 flex gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="flex-1 text-pretty leading-relaxed text-muted-foreground">
                  {t.text}
                </blockquote>
                <figcaption className="mt-4 border-t border-border pt-4 text-sm font-semibold">
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
