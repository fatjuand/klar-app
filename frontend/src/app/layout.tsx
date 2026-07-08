import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.soyklar.com'),
  title: 'Klar — Cada paso, bien hecho.',
  description: 'Guía migratoria paso a paso para Alemania. Clara, verificada, sin sorpresas. Selector de visa, roadmap, checklists, plan financiero.',
  keywords: ['migrar Alemania', 'Chancenkarte', 'visa Alemania', 'cuenta bloqueada', 'migración', 'expat'],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/logo-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Klar — Tu camino a Alemania, sin sorpresas',
    description: 'Guía paso a paso para latinos. Selector de visa gratis, checklist de la embajada, plan financiero. Creado por alguien que ya pasó por esto.',
    type: 'website',
    locale: 'es_ES',
    siteName: 'Klar',
    url: 'https://www.soyklar.com',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Klar — Tu camino a Alemania, sin sorpresas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Klar — Tu camino a Alemania, sin sorpresas',
    description: 'Selector de visa gratis. Descubre en 2 minutos qué visa te corresponde.',
    images: ['/twitter-image'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script defer src="/_vercel/insights/script.js"></script>
        {/* Structured Data — helps Google understand what Klar is */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Klar",
              "alternateName": "Soy Klar",
              "url": "https://www.soyklar.com",
              "description": "Plataforma financiera migratoria para latinos que quieren vivir en Alemania. Calculadora de gastos, selector de visa, comparador de ciudades, simulador de salario neto.",
              "applicationCategory": "FinanceApplication",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR",
                "description": "Plan gratis disponible. Planes pagos desde €24.99/mes."
              },
              "author": {
                "@type": "Person",
                "name": "Juan David Betancur"
              },
              "inLanguage": "es",
              "keywords": "Chancenkarte, visa Alemania, migración Alemania, cuenta bloqueada, Sperrkonto, costo de vida Alemania, salario neto Alemania, remesas, latinos en Alemania, colombianos en Alemania, mexicanos en Alemania, peruanos en Alemania"
            })
          }}
        />
      </head>
      <body className="bg-white text-klar-blue">
        <Navbar />
        {children}
        <footer className="border-t border-klar-sand/30 mt-12 py-6 px-6 text-center">
          <p className="text-[10px] text-klar-gray-text mb-2">
            Klar es una guía informativa. No garantiza la aprobación de visas ni constituye asesoría legal o migratoria.
            El resultado de tu proceso depende exclusivamente de la evaluación de la embajada alemana.
          </p>
          <p className="text-xs text-klar-gray-text">
            © 2026 Juan David Betancur Molina. Todos los derechos reservados.
          </p>
        </footer>
      </body>
    </html>
  )
}
