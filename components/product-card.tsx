"use client"

import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { formatPrice, type Product } from "@/lib/restaurant-config"
import { staggerItem } from "@/components/reveal"
import { withBasePath } from "@/lib/base-path"

export function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  return (
    <motion.button
      layout
      variants={staggerItem}
      onClick={() => onSelect(product)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-gold/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={withBasePath(product.image) || "/placeholder.svg"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent opacity-60" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-bold leading-tight text-cream">{product.name}</h3>
        {product.description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className={`font-display text-lg font-bold ${product.price === null ? "text-sm text-muted-foreground" : "text-gold"}`}>
            {formatPrice(product.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Ver detalles
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.button>
  )
}
