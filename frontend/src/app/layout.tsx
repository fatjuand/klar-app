import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Klar — Cada paso, bien hecho.',
  description: 'Guía migratoria paso a paso para Alemania. Clara, verificada, sin sorpresas.',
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
      </head>
      <body className="bg-white text-klar-blue">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
