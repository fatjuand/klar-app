import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Empleo en Alemania — Plataformas, salarios y CV por sector | Klar',
  description: 'Guía completa de búsqueda de empleo en Alemania por sector: IT, ingeniería, salud, finanzas. Plataformas con links directos, salarios por ciudad, formato de CV alemán.',
  keywords: ['trabajo en Alemania', 'empleo Alemania latinos', 'salarios Alemania', 'buscar trabajo Alemania', 'CV formato alemán', 'empresas Alemania contratan inglés', 'LinkedIn Alemania', 'empleo Alemania colombianos', 'empleo Alemania mexicanos'],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
