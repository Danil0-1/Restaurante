import { Flame, Phone, MapPin, Clock } from "lucide-react"
import { RESTAURANT_NAME, CONTACT } from "@/lib/restaurant-data"
import {
  InstagramIcon,
  FacebookIcon,
  TiktokIcon,
  WhatsappIcon,
} from "@/components/site/social-icons"

const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Promociones", href: "#promos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
]

const SOCIALS = [
  { Icon: InstagramIcon, href: CONTACT.instagram, label: "Instagram" },
  { Icon: FacebookIcon, href: CONTACT.facebook, label: "Facebook" },
  { Icon: TiktokIcon, href: CONTACT.tiktok, label: "TikTok" },
  { Icon: WhatsappIcon, href: `https://wa.me/${CONTACT.whatsapp}`, label: "WhatsApp" },
]

export function Footer() {
  return (
    <footer id="contacto" className="scroll-mt-20 border-t border-border bg-black/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Flame className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl tracking-wide">{RESTAURANT_NAME}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              El sabor que no puedes resistir. Hamburguesas premium hechas con
              pasión.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">Navegación</h3>
            <ul className="mt-4 space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href={`tel:${CONTACT.phone}`} className="transition-colors hover:text-foreground">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{CONTACT.hours}</span>
              </li>
            </ul>
          </div>

          {/* Horario destacado */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">Horarios</h3>
            <div className="mt-4 rounded-2xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">Estamos abiertos</p>
              <p className="mt-1 font-display text-2xl tracking-wide text-foreground">12:00 – 23:00</p>
              <p className="mt-1 text-sm text-muted-foreground">Todos los días</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {RESTAURANT_NAME}. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ y mucha hambre.</p>
        </div>
      </div>
    </footer>
  )
}
