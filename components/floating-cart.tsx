"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ShoppingBag } from "lucide-react"
import { formatPrice } from "@/lib/restaurant-config"
import { useCart } from "@/lib/cart-context"

export function FloatingCart() {
  const { count, total, openCart, isCartOpen } = useCart()

  return (
    <AnimatePresence>
      {count > 0 && !isCartOpen && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4"
        >
          <button
            onClick={openCart}
            className="mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-full bg-primary px-5 py-4 text-primary-foreground shadow-2xl shadow-primary/30 transition-transform active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/20">
                <ShoppingBag className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-wide">Mi pedido · {count}</span>
            </span>
            <span className="font-display text-base font-extrabold">{formatPrice(total)}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
