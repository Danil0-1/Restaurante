import { CartProvider } from "@/lib/cart-context"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { CategoryNavigation } from "@/components/category-navigation"
import { MenuSection } from "@/components/menu-section"
import { PromotionsSection } from "@/components/promotions-section"
import { AboutSection } from "@/components/about-section"
import { GallerySection } from "@/components/gallery-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { Cart } from "@/components/cart"
import { FloatingCart } from "@/components/floating-cart"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <CategoryNavigation />
        <MenuSection />
        <PromotionsSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />

      {/* Elementos flotantes y overlays */}
      <Cart />
      <FloatingCart />
      <WhatsAppButton />
    </CartProvider>
  )
}
