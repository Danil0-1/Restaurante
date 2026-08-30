import { RESTAURANT_WHATSAPP_NUMBER, formatPrice, restaurantConfig } from "@/lib/restaurant-config"
import type { CartItem } from "@/lib/cart-context"

export type CheckoutData = {
  name: string
  phone: string
  orderType: "recoger" | "domicilio"
  address?: string
  neighborhood?: string
  reference?: string
  notes?: string
}

/** Construye un enlace wa.me con el pedido completo listo para enviar. */
export function buildWhatsappOrderUrl(items: CartItem[], total: number, data: CheckoutData): string {
  const lines: string[] = []
  lines.push(`Hola, quiero realizar un pedido en ${restaurantConfig.name}.`)
  lines.push("")
  lines.push("PEDIDO:")

  for (const item of items) {
    const nameParts = [item.product.name]
    if (item.variant) nameParts.push(`(${item.variant})`)
    const lineTotal = item.product.price !== null ? formatPrice(item.product.price * item.quantity) : "Precio por confirmar"
    lines.push(`${item.quantity}x ${nameParts.join(" ")} — ${lineTotal}`)
    if (item.note) lines.push(`   Indicaciones: ${item.note}`)
  }

  lines.push("")
  lines.push(`TOTAL: ${formatPrice(total)}`)
  lines.push("")
  lines.push("DATOS DEL CLIENTE:")
  lines.push(`Nombre: ${data.name}`)
  lines.push(`Teléfono: ${data.phone}`)
  lines.push(`Tipo de pedido: ${data.orderType === "domicilio" ? "Domicilio" : "Para recoger"}`)

  if (data.orderType === "domicilio") {
    lines.push("")
    lines.push(`Dirección: ${data.address || "-"}`)
    lines.push(`Barrio: ${data.neighborhood || "-"}`)
    if (data.reference) lines.push(`Referencia: ${data.reference}`)
  }

  if (data.notes) {
    lines.push("")
    lines.push("Observaciones:")
    lines.push(data.notes)
  }

  const message = encodeURIComponent(lines.join("\n"))
  return `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}?text=${message}`
}

/** Enlace simple para contacto directo por WhatsApp. */
export function buildWhatsappContactUrl(text?: string): string {
  const base = `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}
