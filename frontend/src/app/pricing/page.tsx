'use client'

import { useState } from 'react'
import Link from 'next/link'

const PLANS = [
  {
    id: 'free',
    name: 'Gratis',
    price: '0€',
    period: 'siempre',
    description: 'Para explorar y entender tu situación migratoria.',
    cta: 'Empezar gratis',
    ctaHref: '/visa-selector',
    highlighted: false,
    features: [
      { text: 'Selector de visa (1 evaluación)', included: true },
      { text: 'Hoja de ruta básica (vista general)', included: true },
      { text: 'FAQ — 5 preguntas de muestra', included: true },
      { text: 'Calculadora básica (solo Chancenkarte)', included: true },
      { text: '3 sectores de empleo', included: true },
      { text: 'Calculadora multi-visa + moneda local', included: false },
      { text: 'Validador de título con IA', included: false },
      { text: 'Buscador Anabin completo (93 universidades)', included: false },
      { text: 'Listas de documentos con validación', included: false },
      { text: 'Sincronización en la nube', included: false },
    ],
  },
  {
    id: 'explorer',
    name: 'Explorador',
    price: '24.99€',
    period: '/mes',
    description: 'Para quienes ya decidieron migrar. Todo lo que necesitas, sin límites.',
    cta: 'Comenzar Explorador',
    ctaHref: '/auth',
    stripePlan: 'explorador',
    highlighted: true,
    features: [
      { text: 'Todo lo del plan Gratis sin límites', included: true },
      { text: 'Calculadora completa (5 visas, 30 ciudades, moneda local)', included: true },
      { text: 'Validador de título con IA (sube foto → resultado)', included: true },
      { text: 'Buscador Anabin completo (93 universidades, 6 países)', included: true },
      { text: 'FAQ completa (20 preguntas) + búsqueda', included: true },
      { text: '12 sectores de empleo + guía CV alemán', included: true },
      { text: 'Listas de documentos con criterios de validación', included: true },
      { text: 'Cronograma personalizado con alertas', included: true },
      { text: 'Sincronización en la nube (multi-dispositivo)', included: true },
      { text: 'Comparador embajada vs tus documentos', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Pro',
    price: '69.99€',
    period: 'pago único',
    description: 'Acceso de por vida. La inversión más barata de todo tu proceso migratorio.',
    cta: 'Obtener Pro — de por vida',
    ctaHref: '/auth',
    stripePlan: 'pro',
    highlighted: false,
    features: [
      { text: 'Todo lo del plan Explorador — para siempre', included: true },
      { text: 'Comparador "lo que pide la embajada vs lo que tienes"', included: true },
      { text: 'Guía de documentos con ejemplos visuales reales', included: true },
      { text: 'Guía de reagrupación familiar (traer pareja/hijos)', included: true },
      { text: 'Validador de documentos v2.0 (pasaporte, seguro, contratos)', included: true },
      { text: 'Acceso de por vida (sin suscripción, sin renovación)', included: true },
      { text: 'Todas las actualizaciones futuras incluidas', included: true },
      { text: 'Soporte prioritario', included: true },
      { text: 'Acceso anticipado a nuevas funciones', included: true },
    ],
  },
]

export default function PricingPage() {
  // Check URL params for payment result
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
  const paymentSuccess = searchParams?.get('success') === 'true'
  const paymentCanceled = searchParams?.get('canceled') === 'true'

  return (
    <main className="min-h-screen px-6 py-12">

      {/* Payment result banners */}
      {paymentSuccess && (
        <div className="max-w-2xl mx-auto mb-8 bg-success/10 border border-success/30 rounded-klar p-6 text-center">
          <p className="text-lg font-semibold text-klar-blue">🎉 ¡Pago exitoso!</p>
          <p className="text-sm text-klar-gray-text mt-1">Tu plan está activo. Ahora tienes acceso completo a todas las herramientas de Klar.</p>
        </div>
      )}
      {paymentCanceled && (
        <div className="max-w-2xl mx-auto mb-8 bg-warning/10 border border-warning/30 rounded-klar p-4 text-center">
          <p className="text-sm text-klar-gray-text">El pago fue cancelado. Puedes intentarlo de nuevo cuando quieras.</p>
        </div>
      )}
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-klar-blue mb-4">
            Transparencia total. Sin sorpresas.
          </h1>
          <p className="text-klar-gray-text text-lg max-w-2xl mx-auto">
            A diferencia de asesores que cobran €600 por un brochure, aquí ves exactamente 
            qué recibes. Información verificada de fuentes oficiales.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {/* Comparison with traditional */}
        <div className="bg-klar-gray-bg rounded-klar p-8 mb-12">
          <h2 className="text-xl font-semibold text-klar-blue text-center mb-6">
            Klar vs. Asesor tradicional
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-klar-cream rounded-lg p-5 border border-klar-sand/50">
              <p className="font-semibold text-critical mb-3">❌ Asesor tradicional</p>
              <ul className="space-y-2 text-sm text-klar-gray-text">
                <li>• €300-600 por una consulta</li>
                <li>• Responde cuando quiere (WhatsApp)</li>
                <li>• No sabes qué incluye hasta que pagas</li>
                <li>• Sin garantía de resultado</li>
                <li>• Una persona, un punto de vista</li>
                <li>• Información puede estar desactualizada</li>
              </ul>
            </div>
            <div className="bg-klar-cream rounded-lg p-5 border-2 border-success/30">
              <p className="font-semibold text-success mb-3">✓ Klar</p>
              <ul className="space-y-2 text-sm text-klar-gray-text">
                <li>• Desde €0 — selector de visa gratis</li>
                <li>• Disponible 24/7, sin esperas</li>
                <li>• Ves exactamente qué recibes ANTES de pagar</li>
                <li>• Basado en fuentes oficiales verificables</li>
                <li>• Sistema completo, no una opinión personal</li>
                <li>• Se actualiza constantemente</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ mini */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-klar-blue text-center mb-6">
            Preguntas sobre el precio
          </h2>
          <div className="space-y-4">
            <FaqItem
              question="¿Puedo usar todo gratis?"
              answer="Puedes hacer la evaluación de visa, ver la hoja de ruta general, y usar la calculadora básica gratis. Las herramientas avanzadas (validador de título con IA, calculadora multi-visa, buscador Anabin completo, listas de documentos) son parte del plan Explorador."
            />
            <FaqItem
              question="¿El plan Premium es pago único de verdad?"
              answer="Sí. Pagas €29.99 una vez y tienes acceso de por vida. Sin renovaciones, sin suscripción. Incluye todas las actualizaciones futuras."
            />
            <FaqItem
              question="¿Puedo cambiar de plan?"
              answer="Sí. Puedes empezar gratis, subir a Explorer cuando lo necesites, y convertir a Premium cuando quieras acceso permanente. Sin penalizaciones."
            />
            <FaqItem
              question="¿Ofrecen reembolso?"
              answer="Sí. Si no estás satisfecho en los primeros 7 días, te devolvemos el dinero sin preguntas."
            />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/visa-selector"
            className="inline-block bg-klar-orange text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-orange-600 transition-colors"
          >
            Empezar gratis — sin tarjeta
          </Link>
          <p className="text-xs text-klar-gray-text mt-3">
            No necesitas tarjeta de crédito para el plan gratis.
          </p>
        </div>
      </div>
    </main>
  )
}

function PlanCard({ plan }: { plan: typeof PLANS[0] }) {
  return (
    <div className={`rounded-klar p-6 flex flex-col ${
      plan.highlighted
        ? 'border-2 border-klar-orange shadow-lg shadow-orange-100 relative'
        : 'border border-klar-sand/50'
    }`}>
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-klar-orange text-white text-xs font-medium px-3 py-1 rounded-full">
          Más popular
        </span>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-klar-blue">{plan.name}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-klar-blue">{plan.price}</span>
          <span className="text-sm text-klar-gray-text">{plan.period}</span>
        </div>
        <p className="text-sm text-klar-gray-text mt-2">{plan.description}</p>
      </div>

      <ul className="space-y-3 flex-1 mb-6">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-2 text-sm">
            {feature.included ? (
              <span className="text-success flex-shrink-0">✓</span>
            ) : (
              <span className="text-gray-300 flex-shrink-0">—</span>
            )}
            <span className={feature.included ? 'text-klar-gray-text' : 'text-gray-300'}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      {(plan as any).stripePlan ? (
        <button
          onClick={async () => {
            try {
              const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ plan: (plan as any).stripePlan }),
              })
              const data = await res.json()
              if (data.url) {
                window.location.href = data.url
              } else {
                alert(data.error || 'Error al iniciar el pago. Intenta de nuevo.')
              }
            } catch {
              alert('Error de conexión. Intenta de nuevo.')
            }
          }}
          className={`block w-full text-center font-medium py-3 rounded-lg transition-colors cursor-pointer ${
            plan.highlighted
              ? 'bg-klar-orange text-white hover:bg-orange-600'
              : 'bg-klar-sand/30 text-klar-blue hover:bg-klar-sand/50'
          }`}
        >
          {plan.cta}
        </button>
      ) : (
        <Link
          href={plan.ctaHref}
          className={`block w-full text-center font-medium py-3 rounded-lg transition-colors ${
            plan.highlighted
              ? 'bg-klar-orange text-white hover:bg-orange-600'
              : 'bg-klar-sand/30 text-klar-blue hover:bg-klar-sand/50'
          }`}
        >
          {plan.cta}
        </Link>
      )}
    </div>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-klar-sand/50 rounded-klar">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-4 flex justify-between items-center hover:bg-klar-sand/20"
      >
        <p className="font-medium text-sm text-klar-blue">{question}</p>
        <span className="text-klar-gray-text">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <p className="px-4 pb-4 text-sm text-klar-gray-text">{answer}</p>
      )}
    </div>
  )
}
