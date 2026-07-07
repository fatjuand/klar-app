import Link from 'next/link'

const SECTIONS = [
  { href: '/visa-selector', icon: '🎯', title: 'Selector de visa', desc: 'Descubre qué visa te corresponde' },
  { href: '/roadmap', icon: '🗺️', title: 'Hoja de ruta', desc: '12 pasos hasta Alemania' },
  { href: '/checklist', icon: '📋', title: 'Documentos', desc: 'Checklist para la cita' },
  { href: '/finance', icon: '💰', title: 'Plan financiero', desc: 'Cuánto necesitas y cuándo' },
  { href: '/calculadora', icon: '🧮', title: 'Calculadora', desc: 'Simula salario y gastos' },
  { href: '/empleo', icon: '💼', title: 'Empleo', desc: 'Plataformas y salarios' },
  { href: '/anabin', icon: '🎓', title: 'Anabin', desc: 'Verifica tu universidad' },
  { href: '/faq', icon: '❓', title: 'FAQ', desc: '20 preguntas frecuentes' },
]

interface ExploreMoreProps {
  currentPage: string
  className?: string
}

export default function ExploreMore({ currentPage, className = '' }: ExploreMoreProps) {
  // Show 4 suggestions, excluding the current page
  const suggestions = SECTIONS.filter(s => s.href !== currentPage).slice(0, 4)

  return (
    <div className={`bg-klar-gray-bg rounded-klar p-6 ${className}`}>
      <p className="text-sm font-semibold text-klar-blue mb-3">Explora más herramientas de Klar:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 p-3 bg-white border border-klar-sand/30 rounded-lg hover:border-klar-orange/50 transition-colors"
          >
            <span className="text-lg">{item.icon}</span>
            <div>
              <p className="text-sm font-medium text-klar-blue">{item.title}</p>
              <p className="text-xs text-klar-gray-text">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
