import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'

export const metadata: Metadata = {
  title: 'LA BRASA REBELDE · Hamburguesas, perros y más',
  description:
<<<<<<< HEAD
    'SABOR SIN REGLAS. Descubre hamburguesas al carbón, perros, papas, desgranados y bebidas. Haz tu pedido y recíbelo por WhatsApp.',
=======
    'SABOR QUE ARDE. Descubre hamburguesas a la brasa, perros, papas rebeldes, maíces y bebidas. Haz tu pedido y recíbelo por WhatsApp.',
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
  generator: 'v0.app',
  icons: {
    icon: '/icon.jpg',
    apple: '/icon.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#161210',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
