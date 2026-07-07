import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Selector de Visa Alemania — ¿Qué visa me corresponde? | Klar',
  description: 'Responde 8 preguntas y descubre qué tipo de visa alemana te corresponde: Chancenkarte, Blue Card, visa de trabajo o freelance. Gratis, en español, con puntaje en tiempo real.',
  keywords: ['visa Alemania', 'Chancenkarte requisitos', 'Blue Card Alemania', 'qué visa necesito Alemania', 'puntos Chancenkarte', 'visa trabajo Alemania colombianos'],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
