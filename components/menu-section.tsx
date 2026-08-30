"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { categories, products, type CategoryId, type Product } from "@/lib/restaurant-config"
import { ProductCard } from "@/components/product-card"
import { ProductModal } from "@/components/product-modal"
import { StaggerContainer } from "@/components/reveal"
import { SELECT_CATEGORY_EVENT } from "@/components/category-navigation"

export function MenuSection() {
  const [active, setActive] = useState<CategoryId>("hamburguesas")
  const [selected, setSelected] = useState<Product | null>(null)

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<CategoryId>).detail
      if (id) setActive(id)
    }
    window.addEventListener(SELECT_CATEGORY_EVENT, handler)
    return () => window.removeEventListener(SELECT_CATEGORY_EVENT, handler)
  }, [])

  const filtered = useMemo(() => products.filter((p) => p.category === active), [active])

  return (
    <section id="menu" className="scroll-mt-20 border-t border-border py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-6 flex flex-col items-center text-center md:mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Carta completa</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-cream sm:text-4xl md:text-5xl">
            Nuestro menú
          </h2>
        </div>

        {/* Pestañas de categorías: se acomodan en varias filas si no caben,
            así todas quedan visibles de una vez, sin deslizar hacia el lado. */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const isActive = cat.id === active
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-cream"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {cat.name}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={setSelected} />
              ))}
            </StaggerContainer>
          </motion.div>
        </AnimatePresence>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
