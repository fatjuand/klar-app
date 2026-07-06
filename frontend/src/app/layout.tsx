import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Klar — Cada paso, bien hecho.',
  description: 'Guía migratoria paso a paso para Alemania. Clara, verificada, sin sorpresas. Selector de visa, roadmap, checklists, plan financiero.',
  keywords: ['migrar Alemania', 'Chancenkarte', 'visa Alemania', 'cuenta bloqueada', 'migración', 'expat'],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Klar — Cada paso, bien hecho.',
    description: 'Migra a Alemania sin sorpresas. La guía que tu asesor debió darte.',
    type: 'website',
    locale: 'es_ES',
    siteName: 'Klar',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Klar — Cada paso, bien hecho.',
    description: 'Migra a Alemania sin sorpresas. Selector de visa gratis.',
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
      <body className="bg-klar-cream text-klar-blue">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
