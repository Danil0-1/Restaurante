"use client"

import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { withBasePath } from "@/lib/base-path"

const gallery = [
  { src: "/food/hero-burger.png", alt: "Hamburguesa gourmet al carbón" },
  { src: "/food/hotdog-2.png", alt: "Perro caliente picante cargado" },
  { src: "/food/fries-1.png", alt: "Papas cargadas con carnes y queso" },
  { src: "/food/desgranado.png", alt: "Desgranado con pollo y queso" },
  { src: "/food/burger-3.png", alt: "Hamburguesa doble cargada" },
  { src: "/food/granizado.png", alt: "Granizado de fruta natural" },
]

export function GallerySection() {
  return (
    <section id="galeria" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">A punta de antojo</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-balance md:text-4xl lg:text-5xl">Galería</h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 0.08}>
              <div
                className={`group relative overflow-hidden rounded-xl border border-border ${
                  i === 0 ? "col-span-2 aspect-video md:col-span-1 md:aspect-square" : "aspect-square"
                }`}
              >
                <Image
                  src={withBasePath(item.src) || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
