import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section — person-centered, emotional */}
      <section className="flex flex-col md:flex-row items-center justify-center min-h-[70vh] md:min-h-[80vh] px-6 relative overflow-hidden">
        {/* Background subtle gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-klar-cream/30 to-klar-sand/20" />

        {/* Left: Text */}
        <div className="flex-1 max-w-lg text-center md:text-left py-12 md:py-0">
          <p className="text-sm font-medium text-klar-orange mb-4 tracking-wide uppercase">
            Para latinos que van a Alemania
          </p>
          <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
            <img src="/logo-icon.svg" alt="" className="h-12 w-12" />
            <h1 className="text-4xl md:text-6xl font-bold text-klar-blue">
              Klar
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-klar-blue/80 mb-2">
            Tu camino a Alemania, sin sorpresas.
          </p>
          <p className="text-base md:text-lg text-klar-gray-text mb-8 italic">
            Cada paso, bien hecho.
          </p>

          <Link
            href="/visa-selector"
            className="inline-block bg-klar-orange text-white font-semibold px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-klar-orange-light hover:scale-105 transition-all shadow-lg shadow-klar-sand/50"
          >
            Descubrir mi visa ideal — Gratis
          </Link>

          <p className="mt-6 text-xs text-klar-gray-text max-w-sm mx-auto md:mx-0">
            Información verificada de fuentes oficiales del gobierno alemán.
            Creado por un migrante, para migrantes. 🌎→🇩🇪
          </p>
        </div>

        {/* Right: Person image */}
        <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-klar-sand/30">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop"
              alt="Grupo de jóvenes profesionales latinos sonriendo — tu futuro en Alemania"
              className="w-full h-full object-cover"
            />
          </div>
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

      {/* Visual break — People succeeding */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80&auto=format&fit=crop"
            alt="Graduados celebrando — tu éxito es posible"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-klar-blue/80 to-klar-blue/60" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <p className="text-white text-2xl md:text-3xl font-bold mb-4">
            Miles ya lo lograron.
          </p>
          <p className="text-white/80 text-lg">
            Con la guía correcta, tu proceso deja de ser un laberinto.
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-klar-gray-text mb-6">
            Lo que dicen nuestros primeros testers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="Parce en la vista del roadmap me demoré bastante sabiendo que tenía que darle al circulito. Yo le pondría un 'Revisado' dentro del drop."
              author="Juan Diego S."
              context="Tester QA — Colombia"
              image="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80&auto=format&fit=crop"
            />
            <TestimonialCard
              quote="La app está robusta y bien pensada. Crea el correo, las redes, el logo... y hazlo legal. Los dominios te los quitan si no los separas."
              author="Jonathan A."
              context="Consultor UX/Negocio — Alemania"
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format&fit=crop"
            />
            <TestimonialCard
              quote="El ocio en €100 no es realista. Si sales seguido sube a €200. Y los botones disabled se ven como activos — confunden."
              author="Nene"
              context="Tester UX/Diseño — Colombia"
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop"
            />
          </div>
          <p className="text-[10px] text-klar-gray-text mt-4 italic">Feedback real de testers que probaron Klar en julio 2026. Todos los comentarios fueron implementados.</p>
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

      {/* Features Section — Full Power Showcase */}
      <section className="py-16 px-6 bg-klar-gray-bg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-3">
            No es un blog. Es una plataforma completa.
          </h2>
          <p className="text-sm text-klar-gray-text text-center mb-12 max-w-lg mx-auto">
            20+ herramientas en un solo lugar. Todo lo que necesitas desde el día que decides migrar hasta tu primer mes en Alemania.
          </p>

          {/* Big number stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="text-center">
              <p className="text-3xl font-bold text-klar-orange">20+</p>
              <p className="text-xs text-klar-gray-text mt-1">Herramientas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-klar-orange">93</p>
              <p className="text-xs text-klar-gray-text mt-1">Universidades en Anabin</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-klar-orange">6</p>
              <p className="text-xs text-klar-gray-text mt-1">Países de origen</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-klar-orange">30</p>
              <p className="text-xs text-klar-gray-text mt-1">Ciudades alemanas</p>
            </div>
          </div>

          {/* Feature grid — 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FeatureCard icon="🧭" title="Selector de Visa" description="8 preguntas → te dice exactamente qué visa te aplica y cuántos puntos tienes" />
            <FeatureCard icon="💬" title="Chat IA 24/7" description="Pregúntale lo que quieras sobre migración — responde como un amigo que ya pasó por esto" />
            <FeatureCard icon="🎓" title="Validador de Diploma" description="Sube foto de tu título y la IA verifica si está reconocido en Alemania (Anabin)" />
            <FeatureCard icon="⚖️" title="Comparador de Ciudades" description="Berlín vs. Múnich vs. Frankfurt — salarios, gastos, clima, comunidad latina" />
            <FeatureCard icon="🧮" title="5 Calculadoras" description="Gastos, salario neto, meta de ahorro, remesas y escenarios de vida" />
            <FeatureCard icon="🗺️" title="Hoja de Ruta 12 pasos" description="Cada paso en orden, con dependencias, tips y errores comunes por evitar" />
            <FeatureCard icon="🔍" title="¿Qué te falta?" description="Marca lo que tienes → te dice qué falta, cuánto tarda y por dónde empezar" />
            <FeatureCard icon="📅" title="Cuenta Regresiva" description="Pon tu fecha de cita y recibe alertas de qué hacer cada semana" />
            <FeatureCard icon="✅" title="Checklist Embajada" description="Lista A + Lista B con 'así SÍ' y 'así NO' para cada documento" />
            <FeatureCard icon="💼" title="Guía de Empleo" description="12 sectores, plataformas con links, salarios por ciudad, formato CV alemán" />
            <FeatureCard icon="✈️" title="Guía de Llegada" description="Anmeldung, banco, seguro, Tax ID — los primeros 14 días explicados" />
            <FeatureCard icon="🏆" title="Logros y Progreso" description="Dashboard gamificado — desbloquea achievements mientras avanzas" />
          </div>

          {/* CTA to tools page */}
          <div className="text-center mt-10">
            <Link
              href="/herramientas"
              className="inline-block text-sm text-klar-orange font-medium hover:underline"
            >
              Ver todas las herramientas →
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
              className="inline-block bg-klar-orange text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-orange-600 transition-colors"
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
