"use client"

import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { businessHours, restaurantConfig, socialLinks } from "@/lib/restaurant-config"
import { buildWhatsappContactUrl } from "@/lib/whatsapp"
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/icons"

export function ContactSection() {
  const waUrl = buildWhatsappContactUrl(`Hola ${restaurantConfig.name}, tengo una consulta.`)

  return (
    <section id="contacto" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">Visítanos o escríbenos</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-balance md:text-4xl lg:text-5xl">Contacto</h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">Dirección</p>
                  <p className="text-sm text-muted-foreground">{restaurantConfig.address}</p>
                  <p className="text-sm text-muted-foreground">{restaurantConfig.neighborhood}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">Teléfono</p>
                  <p className="text-sm text-muted-foreground">{restaurantConfig.phone}</p>
                </div>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                Escríbenos por WhatsApp
              </a>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Síguenos
                </span>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <InstagramIcon className="h-4.5 w-4.5" />
                </a>
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <FacebookIcon className="h-4.5 w-4.5" />
                </a>
                <a
                  href={socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <TikTokIcon className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <p className="font-semibold">Horarios de atención</p>
              </div>
              <ul className="divide-y divide-border">
                {businessHours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="font-medium">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
