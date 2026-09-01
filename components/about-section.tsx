"use client"

import Image from "next/image"
import { Leaf } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { aboutContent } from "@/lib/restaurant-config"
import { withBasePath } from "@/lib/base-path"

export function AboutSection() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <Reveal>
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <Image
                src={withBasePath("/food/ambiance.png")}
<<<<<<< HEAD
                alt="Cocina de La Brasa Rebelde preparando hamburguesas al carbón"
=======
                alt="Cocina de La Brasa Rebelde preparando hamburguesas a la brasa"
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
                width={720}
                height={720}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-widest text-gold">
              <Leaf className="h-3.5 w-3.5" />
              Nosotros
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-balance md:text-4xl lg:text-5xl">
              {aboutContent.title}
            </h2>
            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              {aboutContent.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
