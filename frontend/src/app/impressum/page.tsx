'use client'

import Link from 'next/link'

export default function ImpressumPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-klar-gray-text hover:text-klar-blue mb-6 inline-block">← Volver al inicio</Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Impressum</h1>
        <p className="text-sm text-klar-gray-text mb-2">Aviso legal obligatorio según §5 TMG (Telemediengesetz — Ley de medios telemáticos de Alemania)</p>
        <p className="text-xs text-klar-gray-text mb-8 italic">
          Todo servicio web accesible desde Alemania debe publicar un Impressum. Esto es un requisito legal alemán, no opcional.
        </p>

        <div className="prose prose-sm max-w-none space-y-6 text-klar-gray-text">

          <section className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-klar-blue mb-4">Información del responsable</h2>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-klar-blue uppercase">Nombre / Razón social</p>
                {/* TODO: Actualizar cuando se registre la empresa */}
                <p className="text-sm">Juan David Betancur Molina</p>
                <p className="text-[10px] text-warning">(Pendiente: actualizar con razón social cuando se registre en Cámara de Comercio)</p>
              </div>

              <div>
                <p className="text-xs font-medium text-klar-blue uppercase">Dirección</p>
                <p className="text-sm">Medellín, Colombia</p>
                <p className="text-[10px] text-klar-gray-text">(Dirección completa se publicará con el registro empresarial)</p>
              </div>

              <div>
                <p className="text-xs font-medium text-klar-blue uppercase">Contacto</p>
                <p className="text-sm">Email: hola@soyklar.com</p>
              </div>

              <div>
                <p className="text-xs font-medium text-klar-blue uppercase">NIT / Identificación fiscal</p>
                <p className="text-sm text-klar-gray-text italic">Pendiente de registro</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">Responsabilidad por contenido</h2>
            <p>
              Según el §7 párrafo 1 TMG, como proveedor del servicio somos responsables de nuestro propio
              contenido en estas páginas conforme a las leyes generales. Sin embargo, según §§8 a 10 TMG,
              no estamos obligados a supervisar información transmitida o almacenada de terceros, ni a
              investigar circunstancias que indiquen actividad ilegal.
            </p>
            <p className="mt-2">
              Las obligaciones de eliminar o bloquear el uso de información según las leyes generales
              permanecen inalteradas. Sin embargo, la responsabilidad a este respecto solo es posible
              desde el momento en que se tiene conocimiento de una violación concreta.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">Responsabilidad por enlaces</h2>
            <p>
              Nuestra oferta contiene enlaces a sitios web externos de terceros, sobre cuyo contenido
              no tenemos influencia. Por lo tanto, no podemos asumir ninguna responsabilidad por estos
              contenidos externos. El proveedor o operador respectivo de las páginas enlazadas es
              siempre responsable del contenido de las páginas enlazadas.
            </p>
            <p className="mt-2">
              Los enlaces externos en Klar (Expatrio, Fintiba, embajadas, etc.) se proporcionan
              como referencia informativa. No tenemos afiliación comercial con estos proveedores
              salvo que se indique explícitamente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">Derechos de autor</h2>
            <p>
              El contenido y las obras creadas por los operadores de este sitio están sujetos a la
              ley colombiana de derechos de autor (Ley 23 de 1982) y a tratados internacionales.
              La reproducción, edición, distribución y cualquier tipo de uso fuera de los límites
              de la ley de derechos de autor requieren el consentimiento escrito del autor o creador.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">Protección de datos</h2>
            <p>
              Consulta nuestra <Link href="/privacidad" className="text-klar-orange hover:underline">Política de Privacidad</Link> para
              información detallada sobre cómo tratamos los datos personales.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">Resolución de disputas</h2>
            <p>
              La Comisión Europea proporciona una plataforma de resolución de disputas en línea (ODR):
              {' '}<a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-klar-orange hover:underline">
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="mt-2">
              No estamos obligados ni dispuestos a participar en procedimientos de resolución
              de disputas ante una entidad de arbitraje de consumidores.
            </p>
          </section>

        </div>

        {/* Footer nav */}
        <div className="mt-12 pt-6 border-t border-klar-sand/30 flex gap-4 text-sm">
          <Link href="/terminos" className="text-klar-orange hover:underline">Términos y Condiciones</Link>
          <Link href="/privacidad" className="text-klar-orange hover:underline">Política de Privacidad</Link>
        </div>
      </div>
    </main>
  )
}
