import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Calculadora de Gastos Alemania — Cuánto necesitas para emigrar | Klar',
  description: 'Calcula exactamente cuánto dinero necesitas para vivir en Alemania. Cuenta bloqueada, alquiler, comida, transporte, salario neto, remesas. Por ciudad y tipo de visa. En tu moneda local.',
  keywords: ['costo de vida Alemania', 'cuenta bloqueada Alemania', 'Sperrkonto', 'cuánto cuesta vivir en Alemania', 'salario neto Alemania calculadora', 'gastos Alemania latinos', 'remesas Alemania Colombia', 'remesas Alemania México'],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
