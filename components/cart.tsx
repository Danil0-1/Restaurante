"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { formatPrice } from "@/lib/restaurant-config"
import { useCart } from "@/lib/cart-context"
import { CheckoutForm } from "@/components/checkout-form"
import { withBasePath } from "@/lib/base-path"

type Step = "cart" | "checkout" | "done"

export function Cart() {
  const { items, count, total, isCartOpen, closeCart, increment, decrement, removeItem } = useCart()
  const [step, setStep] = useState<Step>("cart")
  const [lastOrderUrl, setLastOrderUrl] = useState<string | null>(null)

  useEffect(() => {
    if (isCartOpen) setStep(items.length === 0 ? "cart" : step === "done" ? "cart" : step)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen])

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isCartOpen])

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-background/75 backdrop-blur-sm" onClick={closeCart} />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="relative flex h-full w-full max-w-md flex-col bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2">
                {step === "checkout" && (
                  <button
                    onClick={() => setStep("cart")}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary"
                    aria-label="Volver al pedido"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                )}
                <h2 className="font-display text-lg font-extrabold text-cream">
                  {step === "checkout" ? "Tus datos" : step === "done" ? "Pedido listo" : "Mi pedido"}
                  {step === "cart" && count > 0 && <span className="text-gold"> · {count}</span>}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Empty state */}
            {items.length === 0 && step !== "done" && (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-border text-muted-foreground">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <p className="text-muted-foreground">Tu pedido está vacío. Agrega algo delicioso del menú.</p>
                <button
                  onClick={closeCart}
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Ver el menú
                </button>
              </div>
            )}

            {/* Cart step */}
            {items.length > 0 && step === "cart" && (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="flex flex-col gap-3">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.key}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          className="flex gap-3 overflow-hidden rounded-2xl border border-border bg-background p-3"
                        >
                          <img
                            src={withBasePath(item.product.image) || "/placeholder.svg"}
                            alt={item.product.name}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-bold text-cream">{item.product.name}</p>
                                {item.variant && <p className="text-xs text-gold">{item.variant}</p>}
                                {item.note && (
                                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{item.note}</p>
                                )}
                              </div>
                              <button
                                onClick={() => removeItem(item.key)}
                                className="shrink-0 text-muted-foreground transition-colors hover:text-primary"
                                aria-label={`Eliminar ${item.product.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="flex items-center gap-1 rounded-full border border-border">
                                <button
                                  onClick={() => decrement(item.key)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary"
                                  aria-label="Disminuir"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-6 text-center text-sm font-bold text-cream">{item.quantity}</span>
                                <button
                                  onClick={() => increment(item.key)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-cream transition-colors hover:bg-secondary"
                                  aria-label="Aumentar"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="text-sm font-bold text-gold">
                                {item.product.price !== null
                                  ? formatPrice(item.product.price * item.quantity)
                                  : "Por confirmar"}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>

                <div className="border-t border-border p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <span className="font-display text-2xl font-extrabold text-cream">{formatPrice(total)}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setStep("checkout")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
                    >
                      Finalizar pedido
                    </button>
                    <button
                      onClick={closeCart}
                      className="w-full rounded-full px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-cream"
                    >
                      Continuar comprando
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Checkout step */}
            {items.length > 0 && step === "checkout" && (
              <CheckoutForm
                onConfirmed={(waUrl) => {
                  setLastOrderUrl(waUrl)
                  setStep("done")
                }}
              />
            )}

            {/* Done step */}
            {step === "done" && (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <Check className="h-9 w-9" />
                </motion.div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-cream">Abriendo WhatsApp</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Se abrió WhatsApp con tu pedido listo para enviar. Si no se abrió, usa el botón de abajo.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-2">
                  {lastOrderUrl && (
                    <a
                      href={lastOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      Abrir WhatsApp con mi pedido
                    </a>
                  )}
                  <button
                    onClick={closeCart}
                    className="w-full rounded-full border border-border px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-secondary"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
