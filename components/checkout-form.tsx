"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bike, Send, Store } from "lucide-react"
import { formatPrice } from "@/lib/restaurant-config"
import { useCart } from "@/lib/cart-context"
import { buildWhatsappOrderUrl, type CheckoutData } from "@/lib/whatsapp"

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:border-gold focus:outline-none"

export function CheckoutForm({ onConfirmed }: { onConfirmed: (waUrl: string) => void }) {
  const { items, total, clear } = useCart()
  const [orderType, setOrderType] = useState<"recoger" | "domicilio">("recoger")
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    neighborhood: "",
    reference: "",
    notes: "",
  })
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: false }))
  }

  function validate() {
    const next: Record<string, boolean> = {}
    if (!form.name.trim()) next.name = true
    if (!form.phone.trim()) next.phone = true
    if (orderType === "domicilio") {
      if (!form.address.trim()) next.address = true
      if (!form.neighborhood.trim()) next.neighborhood = true
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const data: CheckoutData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      orderType,
      address: form.address.trim(),
      neighborhood: form.neighborhood.trim(),
      reference: form.reference.trim(),
      notes: form.notes.trim(),
    }

    const url = buildWhatsappOrderUrl(items, total, data)
    window.open(url, "_blank", "noopener,noreferrer")
    onConfirmed(url)
    setTimeout(clear, 400)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {/* Tipo de pedido */}
        <div>
          <p className="mb-2 text-sm font-semibold text-cream">Tipo de pedido</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "recoger", label: "Para recoger", icon: Store },
                { id: "domicilio", label: "Domicilio", icon: Bike },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setOrderType(id)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                  orderType === id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-gold/50 hover:text-cream"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="co-name" className="mb-1.5 block text-sm font-semibold text-cream">
            Nombre
          </label>
          <input
            id="co-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Tu nombre"
            className={`${inputClass} ${errors.name ? "border-primary" : ""}`}
          />
        </div>

        <div>
          <label htmlFor="co-phone" className="mb-1.5 block text-sm font-semibold text-cream">
            Teléfono
          </label>
          <input
            id="co-phone"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="Número de contacto"
            className={`${inputClass} ${errors.phone ? "border-primary" : ""}`}
          />
        </div>

        {orderType === "domicilio" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-5 overflow-hidden"
          >
            <div>
              <label htmlFor="co-address" className="mb-1.5 block text-sm font-semibold text-cream">
                Dirección
              </label>
              <input
                id="co-address"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                placeholder="Calle / carrera y número"
                className={`${inputClass} ${errors.address ? "border-primary" : ""}`}
              />
            </div>
            <div>
              <label htmlFor="co-neighborhood" className="mb-1.5 block text-sm font-semibold text-cream">
                Barrio
              </label>
              <input
                id="co-neighborhood"
                value={form.neighborhood}
                onChange={(e) => update("neighborhood", e.target.value)}
                placeholder="Tu barrio"
                className={`${inputClass} ${errors.neighborhood ? "border-primary" : ""}`}
              />
            </div>
            <div>
              <label htmlFor="co-reference" className="mb-1.5 block text-sm font-semibold text-cream">
                Referencia
              </label>
              <input
                id="co-reference"
                value={form.reference}
                onChange={(e) => update("reference", e.target.value)}
                placeholder="Punto de referencia (opcional)"
                className={inputClass}
              />
            </div>
          </motion.div>
        )}

        <div>
          <label htmlFor="co-notes" className="mb-1.5 block text-sm font-semibold text-cream">
            Observaciones generales
          </label>
          <textarea
            id="co-notes"
            rows={2}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Indicaciones para todo el pedido (opcional)"
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      <div className="border-t border-border p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total</span>
          <span className="font-display text-2xl font-extrabold text-cream">{formatPrice(total)}</span>
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
        >
          <Send className="h-4 w-4" />
          Enviar pedido por WhatsApp
        </button>
      </div>
    </form>
  )
}
