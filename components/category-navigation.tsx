"use client"

import { motion } from "framer-motion"
import { categories, type CategoryId } from "@/lib/restaurant-config"
import { Reveal, StaggerContainer, staggerItem } from "@/components/reveal"
import { withBasePath } from "@/lib/base-path"

export const SELECT_CATEGORY_EVENT = "labrasarebelde:select-category"

export function selectCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent<CategoryId>(SELECT_CATEGORY_EVENT, { detail: id }))
  const menu = document.getElementById("menu")
  if (menu) menu.scrollIntoView({ behavior: "smooth" })
}

export function CategoryNavigation() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <Reveal>
        <div className="mb-6 flex flex-col items-center text-center md:mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Nuestro menú</span>
          <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-cream sm:text-4xl md:text-5xl">
            ¿Qué se te antoja?
          </h2>
        </div>
      </Reveal>

      {/* Grilla que se acomoda hacia abajo: todas las categorías visibles de
          una vez, sin necesidad de deslizar. Si sobra una (número impar),
          esa última tarjeta ocupa el ancho completo como banner. */}
      <StaggerContainer className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat, i) => {
          const isOddLast = categories.length % 2 !== 0 && i === categories.length - 1
          return (
            <motion.button
              key={cat.id}
              variants={staggerItem}
              onClick={() => selectCategory(cat.id)}
              whileTap={{ scale: 0.97 }}
              className={`group relative overflow-hidden rounded-2xl border border-border text-left ${
                isOddLast ? "col-span-2 aspect-[16/9] md:col-span-1 md:aspect-[4/5]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={withBasePath(cat.image) || "/placeholder.svg"}
                alt={cat.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-active:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                <span className="font-display text-base font-bold leading-tight text-cream md:text-lg">
                  {cat.name}
                </span>
                <span className="mt-1 block h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-8" />
              </div>
            </motion.button>
          )
        })}
      </StaggerContainer>
    </section>
  )
}
