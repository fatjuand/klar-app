import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.soyklar.com'),
  title: 'Klar — Cada paso, bien hecho.',
  description: 'Guía migratoria paso a paso para Alemania. Clara, verificada, sin sorpresas. Selector de visa, roadmap, checklists, plan financiero.',
  keywords: ['migrar Alemania', 'Chancenkarte', 'visa Alemania', 'cuenta bloqueada', 'migración', 'expat'],
  icons: {
    icon: '/favicon.ico',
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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Klar — Tu camino a Alemania, sin sorpresas',
    description: 'Selector de visa gratis. Descubre en 2 minutos qué visa te corresponde.',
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
      </head>
      <body className="bg-white text-klar-blue">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
