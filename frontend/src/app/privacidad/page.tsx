'use client'

import Link from 'next/link'

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-klar-gray-text hover:text-klar-blue mb-6 inline-block">← Volver al inicio</Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Política de Privacidad</h1>
        <p className="text-sm text-klar-gray-text mb-8">Última actualización: 8 de julio de 2026</p>

        <div className="prose prose-sm max-w-none space-y-6 text-klar-gray-text">

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">1. Responsable del tratamiento</h2>
            <p>
              El responsable del tratamiento de tus datos personales es Klar (soyklar.com),
              operado por Juan David Betancur Molina, con domicilio en Medellín, Colombia.
            </p>
            <p className="mt-2">Contacto: <strong>hola@soyklar.com</strong></p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">2. Datos que recopilamos</h2>

            <h3 className="text-base font-medium text-klar-blue mt-4">2.1 Datos proporcionados por el usuario</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Correo electrónico (al registrarse)</li>
              <li>Respuestas al selector de visa (profesión, experiencia, idioma)</li>
              <li>Progreso en la hoja de ruta y checklists</li>
              <li>Fecha de cita de embajada (si la proporciona)</li>
            </ul>

            <h3 className="text-base font-medium text-klar-blue mt-4">2.2 Datos recopilados automáticamente</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Datos de navegación (páginas visitadas, duración de sesión)</li>
              <li>Dirección IP (anonimizada)</li>
              <li>Tipo de dispositivo y navegador</li>
              <li>País de origen (inferido por IP, no almacenado de forma precisa)</li>
            </ul>

            <h3 className="text-base font-medium text-klar-blue mt-4">2.3 Datos que NO recopilamos</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Número de pasaporte ni documentos de identidad</li>
              <li>Datos bancarios (los pagos los procesa Stripe directamente)</li>
              <li>Fotografías de documentos (el validador con IA procesa en memoria y no almacena imágenes)</li>
              <li>Ubicación GPS precisa</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">3. Finalidad del tratamiento</h2>
            <p>Utilizamos tus datos para:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Proporcionar el servicio (guardar progreso, personalizar recomendaciones)</li>
              <li>Procesar pagos (a través de Stripe)</li>
              <li>Enviar comunicaciones del servicio (solo si te registras)</li>
              <li>Mejorar la plataforma (analytics anónimos)</li>
              <li>Cumplir obligaciones legales</li>
            </ul>
            <p className="mt-2">
              <strong>Nunca</strong> vendemos, alquilamos ni compartimos tus datos personales con terceros
              para fines de marketing.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">4. Base legal del tratamiento</h2>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Consentimiento:</strong> Al registrarte y usar el servicio</li>
              <li><strong>Ejecución contractual:</strong> Para proporcionar el servicio contratado</li>
              <li><strong>Interés legítimo:</strong> Para mejorar el servicio y prevenir fraude</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">5. Servicios de terceros</h2>
            <p>Klar utiliza los siguientes servicios que pueden procesar datos:</p>

            <div className="mt-3 space-y-3">
              <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                <p className="font-medium text-klar-blue text-sm">Supabase (autenticación y base de datos)</p>
                <p className="text-xs">Servidor en Frankfurt (eu-central-1). Datos almacenados en la UE.</p>
              </div>
              <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                <p className="font-medium text-klar-blue text-sm">Stripe (pagos)</p>
                <p className="text-xs">Procesa pagos con tarjeta. Klar no almacena datos de tarjeta. Cumple PCI DSS.</p>
              </div>
              <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                <p className="font-medium text-klar-blue text-sm">Vercel (hosting y analytics)</p>
                <p className="text-xs">Analytics web básicos (páginas vistas, sin identificación personal).</p>
              </div>
              <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                <p className="font-medium text-klar-blue text-sm">OpenAI (validador de diploma con IA)</p>
                <p className="text-xs">Las imágenes se envían para análisis y no se almacenan. No se usan para entrenamiento.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">6. Cumplimiento GDPR (Reglamento General de Protección de Datos)</h2>
            <p>
              Dado que Klar presta servicios a personas que migran a la Unión Europea, cumplimos con el
              GDPR (Reglamento UE 2016/679). Como usuario, tienes derecho a:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Acceso:</strong> Solicitar una copia de tus datos personales</li>
              <li><strong>Rectificación:</strong> Corregir datos inexactos</li>
              <li><strong>Eliminación:</strong> Solicitar la eliminación de tus datos (&quot;derecho al olvido&quot;)</li>
              <li><strong>Portabilidad:</strong> Recibir tus datos en formato estructurado</li>
              <li><strong>Oposición:</strong> Oponerte al procesamiento de tus datos</li>
              <li><strong>Limitación:</strong> Solicitar la restricción del tratamiento</li>
            </ul>
            <p className="mt-2">
              Para ejercer cualquiera de estos derechos, escríbenos a <strong>hola@soyklar.com</strong>.
              Responderemos en un máximo de 30 días.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">7. Ley 1581 de 2012 (Colombia)</h2>
            <p>
              En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la
              República de Colombia, informamos que los datos personales recopilados serán tratados
              conforme a las finalidades descritas en esta política. El titular puede ejercer sus
              derechos de conocer, actualizar, rectificar y suprimir sus datos personales.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">8. Cookies y almacenamiento local</h2>
            <p>Klar utiliza:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>localStorage:</strong> Para guardar progreso offline (no se envía a servidores)</li>
              <li><strong>Cookies de sesión:</strong> Para mantener tu sesión activa (autenticación)</li>
              <li><strong>Cookies de analytics:</strong> Vercel Web Analytics (anónimo, sin seguimiento personal)</li>
            </ul>
            <p className="mt-2">No utilizamos cookies de marketing ni de seguimiento de terceros.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">9. Retención de datos</h2>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Datos de cuenta: Mientras la cuenta esté activa + 30 días después de eliminación</li>
              <li>Datos de pago: Según requisitos legales de Stripe (hasta 7 años para facturación)</li>
              <li>Analytics: 90 días (Vercel, datos agregados y anónimos)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">10. Seguridad</h2>
            <p>
              Implementamos medidas de seguridad razonables: cifrado en tránsito (HTTPS/TLS),
              Row Level Security (RLS) en base de datos, y acceso restringido a datos personales.
              Sin embargo, ningún sistema es 100% seguro. En caso de brecha de seguridad,
              notificaremos a los usuarios afectados dentro de las 72 horas siguientes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">11. Menores de edad</h2>
            <p>
              Klar no está dirigido a menores de 16 años. No recopilamos intencionalmente datos
              de menores. Si descubrimos que hemos recopilado datos de un menor, los eliminaremos
              de inmediato.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">12. Cambios en esta política</h2>
            <p>
              Podemos actualizar esta política periódicamente. Publicaremos los cambios en esta página
              con la nueva fecha de actualización. Para cambios significativos, notificaremos por email
              a los usuarios registrados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-klar-blue">13. Contacto</h2>
            <p>
              Para cualquier consulta sobre privacidad: <strong>hola@soyklar.com</strong>
            </p>
          </section>

        </div>

        {/* Footer nav */}
        <div className="mt-12 pt-6 border-t border-klar-sand/30 flex gap-4 text-sm">
          <Link href="/terminos" className="text-klar-orange hover:underline">Términos y Condiciones</Link>
          <Link href="/impressum" className="text-klar-orange hover:underline">Impressum</Link>
        </div>
      </div>
    </main>
  )
}
