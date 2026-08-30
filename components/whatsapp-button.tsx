"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { buildWhatsappContactUrl } from "@/lib/whatsapp"
import { restaurantConfig } from "@/lib/restaurant-config"

export function WhatsAppButton() {
  const { count, isCartOpen } = useCart()
  // Se eleva por encima de la barra flotante del pedido para no taparla.
  const raised = count > 0 && !isCartOpen

  return (
    <motion.a
      href={buildWhatsappContactUrl(`Hola, quiero información de ${restaurantConfig.name}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl shadow-accent/30"
      animate={{
        bottom: raised ? 92 : 20,
        y: [0, -6, 0],
      }}
      transition={{
        bottom: { type: "spring", stiffness: 300, damping: 30 },
        y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
      <MessageCircle className="relative h-6 w-6" />
    </motion.a>
  )
}
