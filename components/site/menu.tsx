"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/site/section-heading"
import {
  MENU_FILTERS,
  PRODUCTS,
  formatPrice,
  type Category,
} from "@/lib/restaurant-data"

const TAG_STYLES: Record<string, string> = {
  Popular: "bg-primary text-primary-foreground",
  Nuevo: "bg-accent text-accent-foreground",
  Favorito: "bg-amber-glow text-background",
}

export function Menu() {
  const [filter, setFilter] = useState<Category | "todos">("todos")

  const products = useMemo(
    () => (filter === "todos" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section id="menu" className="scroll-mt-20 bg-gradient-to-b from-transparent to-black/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Menú"
          title={<>LOS <span className="text-gradient-flame">FAVORITOS</span> DE LA CASA</>}
          subtitle="Cada hamburguesa está hecha al momento con ingredientes frescos y mucho amor."
        />

        {/* Filtros */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {MENU_FILTERS.map((f) => {
            const active = filter === f.value
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {products.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.tag && (
                    <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${TAG_STYLES[product.tag]}`}>
                      {product.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl tracking-wide text-foreground">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">{formatPrice(product.price)}</span>
                    <Button
                      size="icon"
                      aria-label={`Agregar ${product.name}`}
                      className="h-11 w-11 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110 hover:bg-primary/90 active:scale-90"
                    >
                      <Plus className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {products.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            Pronto agregaremos productos en esta categoría. 🍔
          </p>
        )}
      </div>
    </section>
  )
}
