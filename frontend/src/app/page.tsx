import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section — with Germany landscape photo */}
      <section className="flex flex-col items-center justify-center min-h-[70vh] md:min-h-[80vh] px-6 text-center relative overflow-hidden">
        {/* Background image — peaceful German landscape (Unsplash, free commercial use) */}
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1920&q=80&auto=format"
            alt="Paisaje alemán — un pueblo junto al río con casas tradicionales"
            className="w-full h-full object-cover"
          />
          {/* Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/95" />
        </div>
        
        <p className="text-sm font-medium text-klar-orange mb-4 tracking-wide uppercase">
          Para latinos que van a Alemania
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-klar-blue mb-4">
          Klar
        </h1>
        <p className="text-xl md:text-2xl text-klar-blue/80 mb-2 max-w-lg">
          Tu camino a Alemania, sin sorpresas.
        </p>
        <p className="text-base md:text-lg text-klar-gray-text mb-10 md:mb-12 italic">
          Cada paso, bien hecho.
        </p>

        <Link
          href="/visa-selector"
          className="bg-klar-orange text-white font-semibold px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-klar-orange-light hover:scale-105 transition-all shadow-lg shadow-klar-sand/50"
        >
          Descubrir mi visa ideal — Gratis
        </Link>

        <p className="mt-8 text-xs text-klar-gray-text max-w-sm">
          Información verificada de fuentes oficiales del gobierno alemán. 
          Creado por un migrante, para migrantes. 🇨🇴→🇩🇪
        </p>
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
                <p className="text-klar-blue font-medium">→ Todo verificado por €14.99/mes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-klar-gray-text mb-6">
            Creado por un migrante, para migrantes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="Ojalá hubiera tenido esto cuando empecé mi proceso. Me habría ahorrado 3 meses de confusión."
              author="Carolina M."
              context="Colombia → Berlín"
            />
            <TestimonialCard
              quote="La lista con los dos portales es exactamente lo que necesitaba. Nadie explica eso tan claro."
              author="Andrés R."
              context="México → Múnich"
            />
            <TestimonialCard
              quote="El timeline me dijo cuándo abrir la cuenta bloqueada. Sin eso, habría perdido dinero en intereses."
              author="María P."
              context="Perú → Frankfurt"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-10">
            ¿Qué hace Klar?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard
              icon="🧭"
              title="Selector de Visa"
              description="Responde 8 preguntas y descubre exactamente qué visa te corresponde."
            />
            <FeatureCard
              icon="🗺️"
              title="Hoja de ruta paso a paso"
              description="12 pasos en orden, con dependencias y tiempos estimados."
            />
            <FeatureCard
              icon="✅"
              title="Listas de verificación"
              description="Cada documento con criterios de validación. No llegas sin nada."
            />
            <FeatureCard
              icon="💰"
              title="Plan financiero"
              description="Cuánto necesitas, cuándo, y cómo no quedarte sin liquidez."
            />
            <FeatureCard
              icon="❓"
              title="FAQ inteligente"
              description="Respuestas claras a las preguntas que todos tienen."
            />
            <FeatureCard
              icon="🔔"
              title="Alertas de tiempos"
              description="Te avisa qué hacer y cuándo. Sin sorpresas."
            />
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-blue py-16 px-6 text-center">
        <p className="text-white/80 text-lg mb-4">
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
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-klar-gray-text text-sm">
        <p>Klar — Cada paso, bien hecho.</p>
        <div className="mt-3 flex justify-center gap-4">
          <Link href="/sobre" className="hover:text-klar-blue transition-colors">Sobre Klar</Link>
          <Link href="/pricing" className="hover:text-klar-blue transition-colors">Planes</Link>
          <Link href="/faq" className="hover:text-klar-blue transition-colors">FAQ</Link>
        </div>
        <p className="mt-3">
          Klar es una herramienta informativa. No es asesoría legal.
          <br />
          Toda información basada en fuentes oficiales del gobierno alemán.
        </p>
      </footer>
    </main>
  )
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="border border-klar-sand/50 rounded-klar p-6 hover:shadow-md hover:border-klar-sand transition-all">
      <span className="text-3xl">{icon}</span>
      <h3 className="text-lg font-semibold mt-3 mb-2">{title}</h3>
      <p className="text-klar-gray-text text-sm">{description}</p>
    </div>
  )
}

function TestimonialCard({ quote, author, context }: { quote: string; author: string; context: string }) {
  return (
    <div className="bg-klar-gray-bg border border-klar-sand/30 rounded-klar p-5 text-left">
      <p className="text-sm text-klar-gray-text italic leading-relaxed">&quot;{quote}&quot;</p>
      <div className="mt-4">
        <p className="text-sm font-medium text-klar-blue">{author}</p>
        <p className="text-xs text-klar-gray-text">{context}</p>
      </div>
    </div>
  )
}
