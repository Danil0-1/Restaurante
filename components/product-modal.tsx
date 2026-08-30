"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Minus, Plus, ShoppingBag, X } from "lucide-react"
import { formatPrice, type Product } from "@/lib/restaurant-config"
import { useCart } from "@/lib/cart-context"
import { withBasePath } from "@/lib/base-path"

export function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addItem, openCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState("")
  const [variant, setVariant] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (product) {
      setQuantity(1)
      setNote("")
      setVariant(product.variants ? product.variants[0] : undefined)
    }
  }, [product])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  function handleAdd() {
    if (!product) return
    addItem(product, { quantity, variant, note })
    onClose()
    setTimeout(openCart, 250)
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border bg-card sm:rounded-3xl"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/70 text-cream backdrop-blur transition-colors hover:bg-background"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
              <img
                src={withBasePath(product.image) || "/placeholder.svg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-5 pt-1">
              <h2 className="font-display text-2xl font-extrabold leading-tight text-cream">{product.name}</h2>
              <p className="mt-1 font-display text-xl font-bold text-gold">{formatPrice(product.price)}</p>

              {product.description && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              )}

              {product.variants && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold text-cream">{product.variantLabel ?? "Opción"}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setVariant(v)}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                          variant === v
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground hover:border-gold/50 hover:text-cream"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <label htmlFor="product-note" className="mb-2 block text-sm font-semibold text-cream">
                  ¿Quieres agregar alguna indicación?
                </label>
                <textarea
                  id="product-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Ej: Sin cebolla, sin tomate, extra queso"
                  className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:border-gold focus:outline-none"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-cream">Cantidad</span>
                <div className="flex items-center gap-1 rounded-full border border-border p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary disabled:opacity-40"
                    disabled={quantity <= 1}
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-display text-lg font-bold text-cream">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-border bg-card p-4">
              <button
                onClick={handleAdd}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                Agregar al pedido
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
