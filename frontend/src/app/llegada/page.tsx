'use client'

import Link from 'next/link'
import ExploreMore from '@/components/ExploreMore'

const GUIDES = [
  {
    id: 'anmeldung',
    icon: '🏛️',
    title: 'Anmeldung (Registro de domicilio)',
    deadline: 'Primeros 14 días',
    urgency: 'critical',
    description: 'Es OBLIGATORIO registrar tu dirección en el Bürgeramt (= oficina ciudadana) dentro de los primeros 14 días. Sin esto no puedes hacer NADA más.',
    steps: [
      'Conseguir el formulario Wohnungsgeberbestätigung (= confirmación del arrendador) firmado por tu casero',
      'Ir al Bürgeramt de tu ciudad CON CITA (pedir online, puede tardar 1-3 semanas)',
      'Llevar: pasaporte, contrato de alquiler, formulario firmado por el casero',
      'Te darán la Meldebescheinigung (= certificado de registro) — GUÁRDALO, lo necesitas para todo'
    ],
    unlocks: ['Cuenta bancaria', 'Tax ID (Steuer-ID)', 'Seguro médico obligatorio', 'Contrato de trabajo'],
    tips: [
      'Si no consigues cita, ve directo al Bürgeramt temprano (6:30 AM) y espera turno — muchos aceptan sin cita',
      'En ciudades grandes (Berlín, Múnich) las citas tardan semanas. Reserva ANTES de llegar si puedes',
      'Tu casero está OBLIGADO por ley a darte el Wohnungsgeberbestätigung. Si se niega, es ilegal.'
    ],
    warning: 'Si no haces el Anmeldung en 14 días puedes recibir multa de hasta €1.000. Además, sin él no puedes abrir cuenta bancaria ni recibir tu Tax ID.',
  },
  {
    id: 'cuenta-bancaria',
    icon: '🏦',
    title: 'Cuenta bancaria alemana',
    deadline: 'Primera semana (después del Anmeldung)',
    urgency: 'high',
    description: 'Necesitas una cuenta alemana (IBAN DE...) para recibir salario, pagar alquiler, y acceder a tu Sperrkonto.',
    steps: [
      'Opción rápida (sin Anmeldung): N26 o Wise — se abren 100% online en 10 minutos',
      'Opción tradicional (con Anmeldung): Sparkasse, Deutsche Bank, Commerzbank — presencial, más servicios',
      'Para abrir: pasaporte + Meldebescheinigung (la de Anmeldung) + número de teléfono alemán',
      'Activar la cuenta y configurar Dauerauftrag (= transferencia automática) para alquiler'
    ],
    unlocks: ['Recibir salario', 'Pagar alquiler por transferencia', 'Desbloquear mensualidad del Sperrkonto'],
    tips: [
      'N26 funciona sin Anmeldung — ábrela el primer día para tener IBAN inmediato',
      'Sparkasse es la más aceptada por caseros y empleadores (es el "banco del pueblo")',
      'Tu Sperrkonto (Expatrio/Fintiba) libera €992/mes automáticamente a tu cuenta alemana'
    ],
    warning: null,
  },
  {
    id: 'seguro-medico',
    icon: '🏥',
    title: 'Seguro médico obligatorio (Krankenversicherung)',
    deadline: 'Antes de empezar a trabajar',
    urgency: 'high',
    description: 'En Alemania el seguro médico es OBLIGATORIO. Sin él no puedes firmar contrato de trabajo. Hay dos tipos: público (GKV) y privado (PKV).',
    steps: [
      'Si vas a ser empleado con salario < €69.300/año bruto: seguro PÚBLICO (GKV) — es lo más común',
      'Opciones principales GKV: TK (Techniker Krankenkasse), AOK, Barmer, DAK',
      'Registrarte online o en oficina con: pasaporte + Meldebescheinigung + contrato de trabajo',
      'El empleador paga ~50% de tu seguro automáticamente (se descuenta del bruto)'
    ],
    unlocks: ['Firmar contrato de trabajo', 'Ir al médico sin pagar', 'Recibir Krankenkarte (tarjeta de seguro)'],
    tips: [
      'TK (Techniker Krankenkasse) es la más popular entre expats — tiene atención en inglés y app moderna',
      'El seguro de viaje (Assist Card, DR-Walter) que trajiste solo vale los primeros días. Debes cambiar a GKV/PKV para trabajar',
      'Si eres freelancer con ingresos altos, el privado (PKV) puede ser más barato al inicio pero sube con la edad'
    ],
    warning: 'Tu seguro de viaje NO es válido para trabajar en Alemania. Debes tener GKV o PKV antes de firmar contrato.',
  },
  {
    id: 'steuer-id',
    icon: '📋',
    title: 'Tax ID (Steueridentifikationsnummer)',
    deadline: 'Llega por correo 2-4 semanas después del Anmeldung',
    urgency: 'medium',
    description: 'Tu número fiscal único (11 dígitos). Lo necesitas para que tu empleador te pague correctamente. Llega automáticamente por correo después del Anmeldung.',
    steps: [
      'Hacer Anmeldung → el Finanzamt (= hacienda) te asigna automáticamente un Steuer-ID',
      'Llega por carta postal a tu dirección registrada en 2-4 semanas',
      'Si no llega: ir al Finanzamt local con pasaporte + Meldebescheinigung',
      'Dar el número a tu empleador para que te descuenten impuestos correctamente'
    ],
    unlocks: ['Recibir salario completo (sin retención extra)', 'Hacer declaración de impuestos anual'],
    tips: [
      'Si tu empleador te necesita YA y no ha llegado el Tax ID: puede pagarte con retención máxima (Steuerklasse 6) y corregir después',
      'Guarda este número DE POR VIDA — es único y no cambia nunca',
      'No confundir Steuer-ID (personal, 11 dígitos) con Steuernummer (de la empresa, diferente formato)'
    ],
    warning: null,
  },
  {
    id: 'auslanderbehorde',
    icon: '🛂',
    title: 'Ausländerbehörde (Oficina de extranjería)',
    deadline: 'Según tu tipo de visa — consultar fecha límite',
    urgency: 'high',
    description: 'La Ausländerbehörde (= oficina de extranjería) es donde conviertes tu visa de entrada en un permiso de residencia real. Los tiempos varían mucho por ciudad.',
    steps: [
      'Agendar cita online (en muchas ciudades la espera es de 2-6 meses — agendar INMEDIATAMENTE)',
      'Reunir documentos: pasaporte, Meldebescheinigung, contrato de trabajo (si ya tienes), seguro médico, foto biométrica, Sperrkonto',
      'Ir a la cita con TODO original + copia',
      'Te darán un Fiktionsbescheinigung (= certificado provisional) mientras procesan tu permiso real'
    ],
    unlocks: ['Permiso de residencia (Aufenthaltserlaubnis)', 'Poder trabajar legalmente tiempo completo', 'Poder viajar dentro de Schengen'],
    tips: [
      'En Berlín la espera puede ser 4+ meses. Agenda el PRIMER DÍA que llegues',
      'El Fiktionsbescheinigung te permite trabajar legalmente mientras esperas',
      'Si consigues trabajo durante tu Chancenkarte: necesitas ir a la Ausländerbehörde para cambiar el tipo de permiso',
      'Lleva TODO. Es mejor llevar documentos de más que de menos — no te devuelven la cita si falta algo'
    ],
    warning: 'Si tu Chancenkarte vence (6 o 12 meses) y NO tienes cita en la Ausländerbehörde, podrías quedar en situación irregular. Agenda ANTES de que venza.',
  },
  {
    id: 'empleo-inicio',
    icon: '💼',
    title: 'Primeros pasos laborales',
    deadline: 'Desde el día 1 (Chancenkarte permite buscar)',
    urgency: 'medium',
    description: 'Con la Chancenkarte puedes trabajar part-time (20h/semana) mientras buscas empleo full-time. Cuando consigas contrato, necesitas cambiar tu visa.',
    steps: [
      'Activar perfil en LinkedIn con ubicación Alemania (cambia el algoritmo)',
      'Registrarte en: StepStone, Indeed Germany, Xing, Glassdoor DE',
      'Aplicar a 5-10 empleos/día mínimo — el mercado alemán es competitivo',
      'Cuando tengas oferta: pedir carta de intención (Arbeitsvertrag) para la Ausländerbehörde',
      'Con contrato firmado: ir a Ausländerbehörde para cambiar Chancenkarte → visa de trabajo'
    ],
    unlocks: ['Salario alemán', 'Seguro médico del empleador', 'Camino a residencia permanente'],
    tips: [
      'Tu CV debe estar en formato alemán (foto, datos personales, orden cronológico inverso)',
      'En IT/tech puedes trabajar en inglés. En otros sectores, B1+ alemán es casi obligatorio',
      'Los Minijobs (€520/mes, sin impuestos) son legales con Chancenkarte y te dan experiencia local',
      'Networking > aplicar en masa. Los alemanes contratan por referencia mucho más que por portal'
    ],
    warning: null,
  },
]

export default function LlegadaPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <p className="text-sm text-klar-orange font-medium mb-2">Fase 2</p>
        <h1 className="text-3xl font-bold text-klar-blue mb-2">Ya estoy en Alemania</h1>
        <p className="text-klar-gray-text mb-8">
          Llegaste. Ahora empieza la vida real. Estos son los trámites obligatorios de tus primeras semanas — en orden de urgencia.
        </p>

        {/* Urgency legend */}
        <div className="flex gap-4 mb-8 text-xs">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-critical" /> Urgente (primeros 14 días)</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Importante (primer mes)</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-info" /> Normal</span>
        </div>

        {/* Guides */}
        <div className="space-y-4">
          {GUIDES.map((guide) => (
            <details key={guide.id} className={`border rounded-klar overflow-hidden ${
              guide.urgency === 'critical' ? 'border-critical/30' :
              guide.urgency === 'high' ? 'border-warning/30' :
              'border-klar-sand/50'
            }`}>
              <summary className="flex items-center gap-3 p-4 cursor-pointer hover:bg-klar-cream/30 transition-colors">
                <span className="text-2xl">{guide.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-klar-blue">{guide.title}</p>
                  <p className="text-xs text-klar-gray-text">{guide.deadline}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  guide.urgency === 'critical' ? 'bg-critical/10 text-critical' :
                  guide.urgency === 'high' ? 'bg-warning/10 text-warning' :
                  'bg-info/10 text-info'
                }`}>
                  {guide.urgency === 'critical' ? '🔴 Urgente' : guide.urgency === 'high' ? '🟡 Importante' : '🔵 Normal'}
                </span>
              </summary>

              <div className="px-4 pb-4 border-t border-klar-sand/30 pt-3 space-y-4">
                <p className="text-sm text-klar-gray-text">{guide.description}</p>

                {/* Warning */}
                {guide.warning && (
                  <div className="bg-critical/5 border-l-4 border-critical p-3 rounded">
                    <p className="text-xs text-critical font-medium">⚠️ {guide.warning}</p>
                  </div>
                )}

                {/* Steps */}
                <div>
                  <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Pasos</p>
                  <ol className="list-decimal list-inside space-y-1.5">
                    {guide.steps.map((step, i) => (
                      <li key={i} className="text-sm text-klar-gray-text">{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Unlocks */}
                <div className="bg-success/5 border border-success/20 rounded-lg p-3">
                  <p className="text-xs font-semibold text-success uppercase mb-1">Esto desbloquea:</p>
                  <ul className="space-y-0.5">
                    {guide.unlocks.map((u, i) => (
                      <li key={i} className="text-xs text-klar-gray-text flex gap-1.5">
                        <span className="text-success">✓</span> {u}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tips */}
                <div>
                  <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Consejos</p>
                  <ul className="space-y-1.5">
                    {guide.tips.map((tip, i) => (
                      <li key={i} className="text-sm text-klar-gray-text flex gap-2">
                        <span className="text-success flex-shrink-0">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-4">
          <p className="text-xs text-klar-gray-text">
            📍 Los tiempos y procedimientos pueden variar por ciudad. Berlín, Múnich y Frankfurt suelen tener esperas más largas.
            Verifica siempre en la web de tu Bürgeramt/Ausländerbehörde local.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <p className="text-sm text-klar-gray-text mb-3">¿Aún no llegaste? Primero completa tu proceso de visa:</p>
          <Link
            href="/roadmap"
            className="inline-block bg-klar-orange text-white font-medium px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            ← Ir a mi Hoja de Ruta
          </Link>
        </div>

        <div className="mt-8">
          <ExploreMore currentPage="/llegada" />
        </div>
      </div>
    </main>
  )
}
