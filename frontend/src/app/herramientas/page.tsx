'use client'

import Link from 'next/link'

const TOOLS = [
  {
    category: 'Empezar',
    items: [
      { href: '/visa-selector', icon: '🧭', title: 'Selector de Visa', description: '8 preguntas → descubre qué visa te aplica', badge: 'Gratis' },
      { href: '/gap-analysis', icon: '🔍', title: '¿Qué me falta?', description: 'Marca lo que tienes y ve exactamente qué te falta', badge: 'Nuevo' },
      { href: '/roadmap', icon: '🗺️', title: 'Mi Hoja de Ruta', description: '12 pasos en orden con progreso guardado', badge: null },
    ]
  },
  {
    category: 'Calculadoras',
    items: [
      { href: '/calculadora', icon: '🧮', title: 'Calculadora de Gastos', description: 'Cuánto dinero necesitas por visa, ciudad y país de origen', badge: null },
      { href: '/calculadora/comparar', icon: '⚖️', title: 'Comparar Ciudades', description: '2 ciudades side by side: salarios, gastos, clima, comunidad', badge: null },
      { href: '/calculadora/meta-ahorro', icon: '🎯', title: 'Meta de Ahorro', description: '"Quiero ahorrar €X en Y meses" → calcula el bruto necesario', badge: null },
      { href: '/calculadora/remesas', icon: '💸', title: 'Calculadora de Remesas', description: 'Cuánto le llega a tu familia después de gastos', badge: null },
      { href: '/calculadora/escenarios', icon: '📊', title: 'Escenarios', description: 'Compara hasta 4 escenarios de vida (ciudad + salario)', badge: null },
    ]
  },
  {
    category: 'Documentos y Título',
    items: [
      { href: '/checklist', icon: '✅', title: 'Checklist Embajada', description: 'Lista A + Lista B con verificación de cada documento', badge: null },
      { href: '/validar-diploma', icon: '🎓', title: 'Validar Diploma con IA', description: 'Sube foto de tu título y verifica si está reconocido', badge: 'IA' },
      { href: '/anabin', icon: '🔎', title: 'Buscador Anabin', description: '93 universidades de 6 países — busca por nombre o siglas', badge: null },
    ]
  },
  {
    category: 'Planificación',
    items: [
      { href: '/timeline', icon: '📅', title: 'Cuenta Regresiva', description: 'Pon tu fecha de cita y ve qué hacer cada semana', badge: null },
      { href: '/finance', icon: '💰', title: 'Plan Financiero', description: 'Desglose completo: cuánto, cuándo y cómo no quedarte sin liquidez', badge: null },
      { href: '/empleo', icon: '💼', title: 'Guía de Empleo', description: '12 sectores con plataformas, salarios y tips por ciudad', badge: null },
      { href: '/citas', icon: '🏛️', title: 'Alertas de Citas', description: 'Reportes crowdsourced de disponibilidad en embajadas', badge: null },
    ]
  },
  {
    category: 'Ya llegué a Alemania',
    items: [
      { href: '/llegada', icon: '✈️', title: 'Guía de Llegada', description: 'Anmeldung, banco, seguro, Tax ID, Ausländerbehörde', badge: 'Nuevo' },
    ]
  },
  {
    category: 'Inteligencia Artificial',
    items: [
      { href: '/chat', icon: '💬', title: 'Chat con Klar', description: 'Pregúntale lo que quieras sobre migración — 24/7 en español', badge: 'IA' },
    ]
  },
  {
    category: 'Mi Progreso',
    items: [
      { href: '/logros', icon: '🏆', title: 'Mis Logros', description: 'Dashboard de progreso + achievements desbloqueables', badge: 'Nuevo' },
      { href: '/profile', icon: '👤', title: 'Mi Proceso', description: 'Resumen de tu visa, progreso y próxima acción', badge: null },
    ]
  },
  {
    category: 'Información',
    items: [
      { href: '/faq', icon: '❓', title: 'Preguntas Frecuentes', description: '40 preguntas con filtro por etapa del proceso', badge: null },
      { href: '/sobre', icon: '📖', title: 'Sobre Klar', description: 'La historia detrás de la app', badge: null },
      { href: '/pricing', icon: '⭐', title: 'Planes', description: 'Gratis / Explorador / Pro — compara qué incluye cada uno', badge: null },
    ]
  },
]

export default function HerramientasPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-klar-blue mb-2">Todas las Herramientas</h1>
        <p className="text-klar-gray-text text-sm mb-10">
          Todo lo que Klar tiene para ayudarte en tu proceso — de un vistazo.
        </p>

        {TOOLS.map((section) => (
          <div key={section.category} className="mb-10">
            <h2 className="text-sm font-semibold text-klar-blue uppercase tracking-wide mb-4">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {section.items.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="border border-klar-sand/50 rounded-klar p-4 hover:border-klar-orange/50 hover:shadow-md transition-all group relative"
                >
                  {tool.badge && (
                    <span className={`absolute top-2 right-2 text-[9px] font-medium px-2 py-0.5 rounded-full ${
                      tool.badge === 'IA' ? 'bg-purple-100 text-purple-700' :
                      tool.badge === 'Nuevo' ? 'bg-klar-orange/10 text-klar-orange' :
                      'bg-success/10 text-success'
                    }`}>
                      {tool.badge}
                    </span>
                  )}
                  <span className="text-2xl">{tool.icon}</span>
                  <p className="font-medium text-klar-blue mt-2 group-hover:text-klar-orange transition-colors text-sm">
                    {tool.title}
                  </p>
                  <p className="text-xs text-klar-gray-text mt-1 leading-relaxed">
                    {tool.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
