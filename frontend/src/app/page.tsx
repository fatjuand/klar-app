import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section — compact with image carousel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-klar-blue via-klar-blue/95 to-klar-blue/90 text-white">
        {/* Background carousel */}
        <div className="absolute inset-0 -z-0">
          <div className="absolute inset-0 flex animate-slide">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=70&auto=format&fit=crop" alt="" className="min-w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=70&auto=format&fit=crop" alt="" className="min-w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=70&auto=format&fit=crop" alt="" className="min-w-full h-full object-cover" />
            <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1920&q=70&auto=format&fit=crop" alt="" className="min-w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-klar-blue/75" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <p className="text-klar-orange font-medium text-sm tracking-wide uppercase mb-3">
            La plataforma #1 en español para migrar a Alemania
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Tu camino a Alemania, sin sorpresas.
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
            20+ herramientas, IA integrada, guías por país. Todo lo que necesitas para planificar, migrar y construir tu vida en Alemania.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Link
              href="/visa-selector"
              className="bg-klar-orange text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-blue-600 hover:scale-105 transition-all shadow-lg"
            >
              Descubrir mi visa ideal — Gratis
            </Link>
            <Link
              href="/herramientas"
              className="border border-white/30 text-white font-medium px-8 py-4 rounded-full text-base hover:bg-white/10 transition-all"
            >
              Ver herramientas
            </Link>
          </div>

          <p className="text-xs text-white/60">
            Fuentes oficiales del gobierno alemán · 6 países · 93 universidades · Chat IA 24/7
          </p>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="bg-klar-gray-bg py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-10">
            Lo que te evitas con Klar:
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-critical text-xl">✗</span>
              <div>
                <p className="text-klar-gray-text line-through">&quot;Llegué sin la foto y me devolvieron&quot;</p>
                <p className="text-klar-blue font-medium">→ Lista que no olvida nada</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-critical text-xl">✗</span>
              <div>
                <p className="text-klar-gray-text line-through">&quot;Bloqueé €11.000 antes de tener cita — meses muertos&quot;</p>
                <p className="text-klar-blue font-medium">→ Cronograma financiero inteligente</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-critical text-xl">✗</span>
              <div>
                <p className="text-klar-gray-text line-through">&quot;Pagué €600 a un asesor que no me dijo todo&quot;</p>
                <p className="text-klar-blue font-medium">→ Todo verificado por €24.99/mes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-klar-gray-text mb-6">
            Desarrollado con feedback real de personas en proceso de migración.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="La UX es intuitiva. Encontré en segundos lo que con un asesor me tomó semanas entender."
              author="Tester QA"
              context="Colombia → Alemania"
              image="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80&auto=format&fit=crop"
            />
            <TestimonialCard
              quote="Las calculadoras y el comparador de ciudades son herramientas que no encontré en ningún otro lado en español."
              author="Tester UX"
              context="Consultor — Alemania"
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format&fit=crop"
            />
            <TestimonialCard
              quote="Me ayudó a darme cuenta de errores que iba a cometer en la embajada. Ahora voy segura."
              author="Tester Diseño"
              context="Colombia → Alemania"
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>

      {/* Phase Selector — Personalized Journey */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-klar-blue mb-2">¿En qué fase estás?</h2>
          <p className="text-sm text-klar-gray-text mb-8">Selecciona tu situación y te llevamos directo a lo que necesitas.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <Link href="/visa-selector" className="border border-klar-sand/50 rounded-klar p-5 hover:border-klar-orange/50 hover:shadow-md transition-all group">
              <p className="text-2xl mb-2">🤔</p>
              <p className="font-medium text-klar-blue group-hover:text-klar-orange">Apenas empiezo</p>
              <p className="text-xs text-klar-gray-text mt-1">No sé qué visa me corresponde ni por dónde empezar</p>
            </Link>

            <Link href="/roadmap" className="border border-klar-sand/50 rounded-klar p-5 hover:border-klar-orange/50 hover:shadow-md transition-all group">
              <p className="text-2xl mb-2">📋</p>
              <p className="font-medium text-klar-blue group-hover:text-klar-orange">Preparando documentos</p>
              <p className="text-xs text-klar-gray-text mt-1">Ya sé mi visa pero necesito reunir todo</p>
            </Link>

            <Link href="/timeline" className="border border-klar-sand/50 rounded-klar p-5 hover:border-klar-orange/50 hover:shadow-md transition-all group">
              <p className="text-2xl mb-2">📅</p>
              <p className="font-medium text-klar-blue group-hover:text-klar-orange">Esperando cita / con fecha</p>
              <p className="text-xs text-klar-gray-text mt-1">Ya tengo cita o estoy esperando que me asignen</p>
            </Link>

            <Link href="/llegada" className="border border-klar-sand/50 rounded-klar p-5 hover:border-klar-orange/50 hover:shadow-md transition-all group">
              <p className="text-2xl mb-2">✈️</p>
              <p className="font-medium text-klar-blue group-hover:text-klar-orange">Ya llegué a Alemania</p>
              <p className="text-xs text-klar-gray-text mt-1">Necesito hacer Anmeldung, cuenta bancaria, seguro</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section — Visual showcase with dark background */}
      <section className="relative py-16 px-6 overflow-hidden">
        {/* Dark background matching hero */}
        <div className="absolute inset-0 bg-gradient-to-br from-klar-blue via-klar-blue/95 to-klar-blue/90" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-3">
            No es un blog. Es una plataforma completa.
          </h2>
          <p className="text-sm text-white/60 text-center mb-12 max-w-lg mx-auto">
            20+ herramientas interactivas. Todo en español. Para planificar tu migración, resolver trámites y crecer profesionalmente en Alemania.
          </p>

          {/* Scrolling tools showcase */}
          <div className="relative mb-12">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
              {[
                { icon: '🧭', title: 'Selector de Visa', desc: '8 preguntas → tu visa ideal' },
                { icon: '💬', title: 'Chat IA 24/7', desc: 'Pregunta lo que quieras' },
                { icon: '🎓', title: 'Validador Diploma', desc: 'IA verifica tu título' },
                { icon: '⚖️', title: 'Comparar Ciudades', desc: 'Side by side: gastos, salarios' },
                { icon: '🧮', title: '5 Calculadoras', desc: 'Gastos, neto, remesas, ahorro' },
                { icon: '🗺️', title: 'Hoja de Ruta', desc: '12 pasos con progreso' },
                { icon: '🔍', title: '¿Qué te falta?', desc: 'Gap analysis personalizado' },
                { icon: '📅', title: 'Cuenta Regresiva', desc: 'Alertas por semana' },
                { icon: '✅', title: 'Checklist', desc: 'Lista A + Lista B embajada' },
                { icon: '💼', title: 'Guía Empleo', desc: '12 sectores + CV alemán' },
                { icon: '✈️', title: 'Guía Llegada', desc: 'Anmeldung, banco, seguro' },
                { icon: '🏆', title: 'Logros', desc: 'Gamification + progreso' },
              ].map((tool, i) => (
                <div key={i} className="flex-shrink-0 w-44 snap-start bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-colors">
                  <span className="text-3xl">{tool.icon}</span>
                  <p className="text-white font-medium text-sm mt-3">{tool.title}</p>
                  <p className="text-white/50 text-xs mt-1">{tool.desc}</p>
                </div>
              ))}
            </div>
            {/* Scroll hint gradient */}
            <div className="absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-klar-blue to-transparent pointer-events-none" />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">20+</p>
              <p className="text-xs text-white/50 mt-1">Herramientas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white">93</p>
              <p className="text-xs text-white/50 mt-1">Universidades</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-klar-mint-strong">6</p>
              <p className="text-xs text-white/50 mt-1">Países de origen</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-klar-mint-strong">30</p>
              <p className="text-xs text-white/50 mt-1">Ciudades alemanas</p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <Link
              href="/herramientas"
              className="inline-block border border-white/30 text-white font-medium px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              Explorar todas las herramientas →
            </Link>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl mb-2">🏛️</p>
              <p className="text-sm font-medium text-klar-blue">Fuentes oficiales</p>
              <p className="text-xs text-klar-gray-text mt-1">Toda la info viene del gobierno alemán, Anabin y embajadas. Con links verificables.</p>
            </div>
            <div>
              <p className="text-2xl mb-2">🤖</p>
              <p className="text-sm font-medium text-klar-blue">Inteligencia Artificial</p>
              <p className="text-xs text-klar-gray-text mt-1">Chat 24/7 + validador de diploma con IA. Respuestas instantáneas, no esperas.</p>
            </div>
            <div>
              <p className="text-2xl mb-2">🇪🇸</p>
              <p className="text-sm font-medium text-klar-blue">100% en español</p>
              <p className="text-xs text-klar-gray-text mt-1">Diseñado para latinos. Guías por país: Colombia, México, Perú, Chile, Argentina, Brasil.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final — with person traveling */}
      <section className="relative py-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80&auto=format&fit=crop"
            alt="Persona viajando con maleta en aeropuerto — tu próximo paso"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-klar-blue/90 via-klar-blue/70 to-klar-blue/80" />
        </div>
        <div className="relative z-10">
          <p className="text-white/90 text-lg mb-4">
            Información verificada. Fuentes oficiales. Sin letra chiquita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/visa-selector"
              className="inline-block bg-klar-orange text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-blue-700 transition-colors"
            >
              Empezar gratis
            </Link>
            <Link
              href="/pricing"
              className="inline-block border border-white/30 text-white font-medium px-8 py-4 rounded-lg text-lg hover:bg-white/10 transition-colors"
            >
              Ver planes
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-klar-gray-text text-sm">
        <p>Klar — Cada paso, bien hecho.</p>
        <div className="mt-3 flex justify-center gap-4">
          <Link href="/sobre" className="hover:text-klar-blue transition-colors">Sobre Klar</Link>
          <Link href="/pricing" className="hover:text-klar-blue transition-colors">Planes</Link>
          <Link href="/faq" className="hover:text-klar-blue transition-colors">FAQ</Link>
        </div>
        <div className="mt-2 flex justify-center gap-4 text-xs">
          <Link href="/terminos" className="hover:text-klar-blue transition-colors">Términos</Link>
          <Link href="/privacidad" className="hover:text-klar-blue transition-colors">Privacidad</Link>
          <Link href="/impressum" className="hover:text-klar-blue transition-colors">Impressum</Link>
        </div>
        <p className="mt-3">
          Klar es una herramienta informativa. No es asesoría legal ni migratoria.
          <br />
          Toda información basada en fuentes oficiales del gobierno alemán.
        </p>
      </footer>
    </main>
  )
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="border border-klar-sand/50 rounded-klar p-6 bg-white hover:shadow-md hover:border-klar-sand transition-all">
      <span className="text-3xl">{icon}</span>
      <h3 className="text-lg font-semibold mt-3 mb-2">{title}</h3>
      <p className="text-klar-gray-text text-sm">{description}</p>
    </div>
  )
}

function TestimonialCard({ quote, author, context, image }: { quote: string; author: string; context: string; image: string }) {
  return (
    <div className="bg-white border border-klar-sand/30 rounded-klar p-5 text-left">
      <p className="text-sm text-klar-gray-text italic leading-relaxed">&quot;{quote}&quot;</p>
      <div className="mt-4 flex items-center gap-3">
        <img src={image} alt={author} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="text-sm font-medium text-klar-blue">{author}</p>
          <p className="text-xs text-klar-gray-text">{context}</p>
        </div>
      </div>
    </div>
  )
}
