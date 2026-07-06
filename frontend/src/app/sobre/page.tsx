import Link from 'next/link'

export default function SobrePage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Inicio
        </Link>

        {/* Hero */}
        <h1 className="text-3xl font-bold text-klar-blue mb-4">
          Klar lo creó alguien que está pasando por lo mismo que tú.
        </h1>

        <p className="text-klar-gray-text leading-relaxed mb-8">
          No somos una empresa grande ni un asesor que cobra €600 sin garantías. 
          Klar nació de la frustración real de un proceso migratorio caótico.
        </p>

        {/* The story */}
        <div className="space-y-6 text-sm text-klar-gray-text leading-relaxed">
          <div className="bg-klar-gray-bg rounded-klar p-6">
            <p className="font-semibold text-klar-blue mb-2">La historia corta:</p>
            <p>
              Soy Juan David, desarrollador de software colombiano. Llevo más de un año 
              preparando mi mudanza a Alemania con la Chancenkarte. En el proceso descubrí 
              que no existe UNA sola herramienta que te guíe paso a paso sin dejarte nada al azar.
            </p>
          </div>

          <h2 className="text-xl font-semibold text-klar-blue pt-4">Lo que me pasó:</h2>

          <p>
            Llegué a la embajada sin la foto biométrica. Nadie me lo advirtió. 
            Había estudiado alemán un año, reunido €14.000, tomado una cita que tardó 
            2 meses en aparecer... y casi pierdo todo por una foto de 3.5x4.5cm.
          </p>

          <p>
            Pagué por una asesoría que me cambió el rumbo (de Job Seeker a Chancenkarte). 
            Mi asesor por WhatsApp no respondía cuando más lo necesitaba. 
            Bloqueé dinero prestado antes de tener cita — pagando intereses por meses sin necesidad.
          </p>

          <p>
            Cada uno de esos errores me costó tiempo, dinero, y tranquilidad. 
            Y descubrí que miles de personas pasan exactamente por lo mismo cada año.
          </p>

          <h2 className="text-xl font-semibold text-klar-blue pt-4">Por qué creé Klar:</h2>

          <p>
            Porque nadie debería llegar sin la foto. Porque nadie debería bloquear 
            €11.000 antes de tener cita. Porque la información existe — pero está 
            dispersa en 20 sitios, en 3 idiomas, y cambia cada año.
          </p>

          <p>
            Klar organiza todo eso en un solo lugar. Paso a paso. Con alertas. 
            Con las dos listas que la embajada no te explica claramente. 
            Con los tiempos financieros que ningún asesor te detalla.
          </p>

          <div className="bg-klar-orange/5 border border-klar-orange/20 rounded-klar p-6 mt-6">
            <p className="font-semibold text-klar-blue mb-2">Mi compromiso:</p>
            <ul className="space-y-2">
              <li>• Toda la información está basada en fuentes oficiales del gobierno alemán</li>
              <li>• No prometo resultados mágicos — te doy las herramientas para que vayas preparado</li>
              <li>• Los precios son transparentes — ves qué recibes antes de pagar</li>
              <li>• Klar se actualiza constantemente con las reglas más recientes</li>
            </ul>
          </div>

          <h2 className="text-xl font-semibold text-klar-blue pt-4">Migrar es un acto de amor.</h2>

          <p>
            Dejamos a nuestra familia, amigos, y la vida que conocemos — para construir 
            algo mejor. Ese sacrificio merece ser acompañado con respeto e información de calidad, 
            no explotado por asesores caros sin garantías.
          </p>

          <p className="font-medium text-klar-blue">
            Cada paso, bien hecho. Eso es Klar.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/visa-selector"
            className="inline-block bg-klar-orange text-white font-semibold px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Descubrir mi visa ideal — Gratis
          </Link>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-klar-gray-text mt-8">
          Klar es una herramienta informativa. No es asesoría legal ni migratoria.
          <br />
          Toda información verificada con fuentes oficiales del gobierno alemán.
        </p>
      </div>
    </main>
  )
}
