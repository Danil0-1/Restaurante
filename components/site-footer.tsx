"use client"

import { MessageCircle, Phone, Clock } from "lucide-react"
import { businessHours, restaurantConfig, socialLinks } from "@/lib/restaurant-config"
import { buildWhatsappContactUrl } from "@/lib/whatsapp"
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/icons"

const navLinks = [
  { href: "#menu", label: "Menú" },
  { href: "#promociones", label: "Promociones" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
]

// Horario del día actual (lunes=0 ... domingo=6), tomado de businessHours.
function todaysHours() {
  const jsDay = new Date().getDay() // 0 = domingo en JS
  const index = jsDay === 0 ? 6 : jsDay - 1
  return businessHours[index]
}

export function SiteFooter() {
  const today = todaysHours()

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight">
              {restaurantConfig.name}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">{restaurantConfig.tagline}</p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold">Navegación</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold">Síguenos</p>
            <div className="flex gap-3">
              <a
                href={buildWhatsappContactUrl(`Hola, quiero información de ${restaurantConfig.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p>{restaurantConfig.address}</p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold" />
                {restaurantConfig.phone}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-gold" />
                {today.day} · {today.hours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="font-display text-sm italic text-gold">El sabor que quieres volver a probar.</p>
          <p className="mt-3 text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {restaurantConfig.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
