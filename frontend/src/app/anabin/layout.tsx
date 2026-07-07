import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Buscador Anabin — ¿Mi universidad está reconocida en Alemania? | Klar',
  description: 'Busca tu universidad por nombre o siglas (UPB, UNAM, UBA, PUCP) y verifica si está reconocida en Alemania para la Chancenkarte. 93 universidades de 6 países latinoamericanos.',
  keywords: ['Anabin', 'universidad reconocida Alemania', 'título reconocido Alemania', 'Anabin Colombia', 'Anabin México', 'reconocimiento título Alemania', 'H+ Anabin'],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
