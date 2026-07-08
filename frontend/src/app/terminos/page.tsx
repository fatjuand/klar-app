'use client'

import Link from 'next/link'

export default function TerminosPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-klar-gray-text hover:text-klar-blue mb-6 inline-block">← Volver al inicio</Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Términos y Condiciones</h1>
        <p className="text-sm text-klar-gray-text mb-8">Última actualización: 8 de julio de 2026</p>

        <div className="prose prose-sm max-w-none space-y-6 text-klar-gray-text">

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">1. Aceptación de los términos</h2>
            <p>
              Al acceder y utilizar Klar (soyklar.com), aceptas estos Términos y Condiciones en su totalidad.
              Si no estás de acuerdo con alguna parte, no debes utilizar el servicio.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">2. Descripción del servicio</h2>
            <p>
              Klar es una plataforma informativa que proporciona guías, herramientas de cálculo y contenido
              orientativo sobre procesos migratorios hacia Alemania. Klar <strong>NO es</strong>:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Una asesoría legal ni migratoria</li>
              <li>Un representante ante embajadas o autoridades migratorias</li>
              <li>Un sustituto de consulta profesional con un abogado de inmigración</li>
              <li>Un gestor de trámites ante ninguna autoridad</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">3. Naturaleza informativa</h2>
            <p>
              Toda la información proporcionada por Klar tiene carácter exclusivamente informativo y orientativo.
              Aunque nos esforzamos por mantener la información actualizada y precisa basándonos en fuentes oficiales
              del gobierno alemán, <strong>no garantizamos</strong> la exactitud, completitud ni vigencia de la información
              en todo momento.
            </p>
            <p className="mt-2">
              Las leyes migratorias, requisitos de visa y procedimientos pueden cambiar sin previo aviso.
              El usuario es responsable de verificar la información directamente con las autoridades competentes
              antes de tomar cualquier decisión.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">4. Limitación de responsabilidad</h2>
            <p>Klar no será responsable por:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Decisiones tomadas por el usuario basándose en la información de la plataforma</li>
              <li>Rechazos de visa o denegaciones de cualquier trámite</li>
              <li>Pérdidas económicas derivadas de seguir la información proporcionada</li>
              <li>Cambios en requisitos o procedimientos no reflejados en la plataforma</li>
              <li>Errores en cálculos financieros (la calculadora es una estimación, no un valor exacto)</li>
              <li>Información desactualizada entre el momento de publicación y la consulta del usuario</li>
            </ul>
            <p className="mt-2">
              El uso de Klar es bajo la responsabilidad exclusiva del usuario. En ningún caso la
              responsabilidad total de Klar excederá el monto pagado por el usuario en los últimos 12 meses.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">5. Cuentas de usuario</h2>
            <p>
              Al crear una cuenta, el usuario se compromete a proporcionar información veraz y a mantener
              la confidencialidad de sus credenciales. Klar se reserva el derecho de suspender o eliminar
              cuentas que violen estos términos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">6. Planes y pagos</h2>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Plan Gratuito:</strong> Acceso limitado a herramientas básicas, sin costo.</li>
              <li><strong>Plan Explorador (suscripción):</strong> Cobro mensual recurrente. Se puede cancelar en cualquier momento. La cancelación es efectiva al final del período ya pagado.</li>
              <li><strong>Plan Pro (pago único):</strong> Acceso de por vida a todas las funcionalidades disponibles al momento de la compra.</li>
            </ul>
            <p className="mt-2">
              Los pagos son procesados por Stripe. Klar no almacena datos de tarjetas de crédito.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">7. Política de reembolso</h2>
            <p>
              Si no estás satisfecho con el servicio, puedes solicitar un reembolso completo dentro de los
              primeros <strong>14 días</strong> desde la compra, sin preguntas. Después de ese período,
              no se realizarán reembolsos por períodos parcialmente utilizados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">8. Propiedad intelectual</h2>
            <p>
              Todo el contenido de Klar (textos, diseños, código, herramientas, marca) es propiedad
              de Klar y está protegido por leyes de propiedad intelectual. No está permitido copiar,
              reproducir o distribuir el contenido sin autorización escrita.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">9. Modificaciones</h2>
            <p>
              Klar se reserva el derecho de modificar estos términos en cualquier momento. Los cambios
              serán publicados en esta página con la fecha de actualización. El uso continuado del servicio
              después de los cambios constituye aceptación de los nuevos términos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">10. Legislación aplicable</h2>
            <p>
              Estos términos se rigen por las leyes de la República de Colombia. Para disputas relacionadas
              con el servicio, las partes acuerdan someterse a la jurisdicción de los tribunales de Medellín, Colombia.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">11. Contacto</h2>
            <p>
              Para preguntas sobre estos términos, escríbenos a: <strong>hola@soyklar.com</strong>
            </p>
          </section>

        </div>

        {/* Footer nav */}
        <div className="mt-12 pt-6 border-t border-klar-sand/30 flex gap-4 text-sm">
          <Link href="/privacidad" className="text-klar-orange hover:underline">Política de Privacidad</Link>
          <Link href="/impressum" className="text-klar-orange hover:underline">Impressum</Link>
        </div>
      </div>
    </main>
  )
}
