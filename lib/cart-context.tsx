"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { Product } from "@/lib/restaurant-config"

export type CartItem = {
  key: string
  product: Product
  quantity: number
  variant?: string
  note?: string
}

type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, opts: { quantity: number; variant?: string; note?: string }) => void
  increment: (key: string) => void
  decrement: (key: string) => void
  removeItem: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function makeKey(product: Product, variant?: string, note?: string) {
  return [product.id, variant ?? "", (note ?? "").trim().toLowerCase()].join("|")
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  function addItem(product: Product, opts: { quantity: number; variant?: string; note?: string }) {
    const key = makeKey(product, opts.variant, opts.note)
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + opts.quantity } : i))
      }
      return [
        ...prev,
        { key, product, quantity: opts.quantity, variant: opts.variant, note: opts.note?.trim() || undefined },
      ]
    })
  }

  function increment(key: string) {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i)))
  }

  function decrement(key: string) {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    )
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }

  function clear() {
    setItems([])
  }

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const total = useMemo(
    () => items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.quantity, 0),
    [items],
  )

  const value: CartContextValue = {
    items,
    count,
    total,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addItem,
    increment,
    decrement,
    removeItem,
    clear,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
