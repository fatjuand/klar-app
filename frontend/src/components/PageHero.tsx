/**
 * PageHero — Visual header for each section with subtle Germany-themed background.
 * Uses Unsplash images (free, no attribution required for commercial use).
 * Keeps the app feeling premium without overwhelming with images.
 */

const HERO_CONFIG: Record<string, { image: string; alt: string }> = {
  '/visa-selector': {
    image: 'https://images.unsplash.com/photo-1449452198679-05c7fd30f416?w=800&q=60&auto=format',
    alt: 'Pasaporte y mapa — selector de visa',
  },
  '/roadmap': {
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=60&auto=format',
    alt: 'Camino en la naturaleza — tu ruta a Alemania',
  },
  '/checklist': {
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=60&auto=format',
    alt: 'Lista de verificación — documentos organizados',
  },
  '/finance': {
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=60&auto=format',
    alt: 'Monedas y billetes — planificación financiera',
  },
  '/empleo': {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=60&auto=format',
    alt: 'Oficina moderna — búsqueda de empleo en Alemania',
  },
  '/faq': {
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=60&auto=format',
    alt: 'Personas conversando — preguntas y respuestas',
  },
  '/timeline': {
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=60&auto=format',
    alt: 'Reloj y calendario — cuenta regresiva',
  },
  '/anabin': {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=60&auto=format',
    alt: 'Universidad — verificación de títulos',
  },
  '/calculadora': {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=60&auto=format',
    alt: 'Gráficos financieros — calculadora de costos',
  },
  '/citas': {
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=60&auto=format',
    alt: 'Edificio de embajada — citas disponibles',
  },
}

interface PageHeroProps {
  page: string
  title: string
  subtitle?: string
}

export default function PageHero({ page, title, subtitle }: PageHeroProps) {
  const config = HERO_CONFIG[page]
  if (!config) return null

  return (
    <div className="relative h-28 sm:h-32 overflow-hidden rounded-klar mb-6">
      {/* Background image */}
      <img
        src={config.image}
        alt={config.alt}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/60" />
      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-5">
        <h1 className="text-xl sm:text-2xl font-bold text-klar-blue">{title}</h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-klar-gray-text mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
