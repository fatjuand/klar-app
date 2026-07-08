'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Requirement {
  id: string
  label: string
  category: 'documento' | 'financiero' | 'tramite'
  estimatedDays: number
  critical: boolean
  tip: string
}

const REQUIREMENTS: Requirement[] = [
  { id: 'pasaporte', label: 'Pasaporte vigente (mín. 6 meses)', category: 'documento', estimatedDays: 1, critical: true, tip: 'Verifica que no venza antes de tu fecha de viaje + 6 meses' },
  { id: 'titulo', label: 'Título universitario (original)', category: 'documento', estimatedDays: 1, critical: true, tip: 'Necesitas el diploma o acta de grado original' },
  { id: 'apostilla', label: 'Apostilla del título', category: 'documento', estimatedDays: 21, critical: true, tip: 'En Colombia: Cancillería (2-3 semanas). En México: SRE. Hazla PRIMERO — tarda más de lo que crees' },
  { id: 'traduccion', label: 'Traducción jurada del título', category: 'documento', estimatedDays: 10, critical: true, tip: 'DESPUÉS de la apostilla. Busca traductor certificado ante el tribunal de tu país' },
  { id: 'anabin', label: 'Verificación en Anabin (H+)', category: 'tramite', estimatedDays: 1, critical: true, tip: 'Busca tu universidad en /anabin. Si no aparece, necesitas evaluación de la ZAB (4-6 semanas)' },
  { id: 'idioma', label: 'Certificado de idioma (alemán A1 o inglés B2)', category: 'documento', estimatedDays: 60, critical: true, tip: 'Goethe A1 se prepara en 2-3 meses. TOEFL/IELTS para inglés' },
  { id: 'cv', label: 'CV en formato alemán', category: 'documento', estimatedDays: 2, critical: false, tip: 'Foto profesional, datos personales, orden cronológico inverso. Máximo 2 páginas' },
  { id: 'experiencia', label: 'Cartas de experiencia laboral', category: 'documento', estimatedDays: 7, critical: false, tip: 'Pide a tus empleadores anteriores y actual. Con fechas, cargo y funciones' },
  { id: 'sperrkonto', label: 'Cuenta bloqueada abierta (€11.208+)', category: 'financiero', estimatedDays: 7, critical: true, tip: 'Expatrio o Fintiba. En Colombia debes ir al banco presencialmente para transferir' },
  { id: 'seguro', label: 'Seguro médico de viaje (€30.000 cobertura)', category: 'financiero', estimatedDays: 1, critical: true, tip: 'Que cubra desde tu fecha de llegada. Vigencia mínima igual a duración de visa' },
  { id: 'foto', label: 'Foto biométrica (3.5×4.5cm, fondo blanco)', category: 'documento', estimatedDays: 1, critical: true, tip: '⚠️ El error #1 — la gente llega sin ella. Hazla en una foto Minuto' },
  { id: 'formulario', label: 'Formulario de solicitud firmado', category: 'tramite', estimatedDays: 1, critical: true, tip: 'Descargar versión actualizada de la web de la embajada. Llenar a mano y firmar' },
  { id: 'submit_portal', label: 'Submit/Proceed en digital.diplo.de', category: 'tramite', estimatedDays: 1, critical: true, tip: '⚠️ SIN ESTO NO TE DAN CITA. Subir todos los docs al portal → click Proceed → esperar "In preliminary review"' },
  { id: 'motivacion', label: 'Carta de motivación (por qué Alemania)', category: 'documento', estimatedDays: 3, critical: false, tip: 'Explica tu plan: qué quieres hacer en Alemania, por qué tu perfil encaja, qué esperas lograr' },
  { id: 'alojamiento', label: 'Comprobante de alojamiento (primeras semanas)', category: 'documento', estimatedDays: 3, critical: false, tip: 'Reserva de Airbnb, hostel, o carta de invitación de un residente' },
]

export default function GapAnalysisPage() {
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setCompleted(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const totalRequired = REQUIREMENTS.filter(r => r.critical).length
  const completedRequired = REQUIREMENTS.filter(r => r.critical && completed.has(r.id)).length
  const progress = Math.round((completedRequired / totalRequired) * 100)

  const missing = REQUIREMENTS.filter(r => !completed.has(r.id))
  const missingCritical = missing.filter(r => r.critical)
  const longestMissing = missingCritical.reduce((max, r) => r.estimatedDays > max ? r.estimatedDays : max, 0)

  const categories = {
    documento: { label: 'Documentos', icon: '📄' },
    financiero: { label: 'Financiero', icon: '💰' },
    tramite: { label: 'Trámites', icon: '🏛️' },
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-klar-blue mb-2">¿Qué te falta?</h1>
        <p className="text-klar-gray-text text-sm mb-8">
          Marca lo que YA tienes listo. Te mostramos exactamente qué te falta y cuánto tiempo necesitas.
        </p>

        {/* Progress summary */}
        <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-5 mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-klar-blue">Requisitos obligatorios</span>
            <span className={`text-sm font-bold ${progress === 100 ? 'text-success' : progress >= 50 ? 'text-warning' : 'text-critical'}`}>
              {completedRequired}/{totalRequired} ({progress}%)
            </span>
          </div>
          <div className="w-full h-3 bg-klar-sand/30 rounded-full">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${progress === 100 ? 'bg-success' : progress >= 50 ? 'bg-warning' : 'bg-critical'}`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Gap summary */}
          {missingCritical.length > 0 ? (
            <div className="mt-4 space-y-2">
              <p className="text-xs text-critical font-medium">
                ⚠️ Te faltan {missingCritical.length} requisitos obligatorios
              </p>
              <p className="text-xs text-klar-gray-text">
                El que más tarda: ~{longestMissing} días. {longestMissing > 14 ? 'Empieza HOY.' : 'Estás a tiempo.'}
              </p>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-xs text-success font-medium">✅ ¡Tienes todos los requisitos obligatorios! Estás listo para tu cita.</p>
            </div>
          )}
        </div>

        {/* Checklist by category */}
        {(Object.keys(categories) as Array<keyof typeof categories>).map(cat => {
          const items = REQUIREMENTS.filter(r => r.category === cat)
          const catCompleted = items.filter(r => completed.has(r.id)).length
          return (
            <div key={cat} className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-klar-blue uppercase flex items-center gap-2">
                  {categories[cat].icon} {categories[cat].label}
                </h2>
                <span className="text-xs text-klar-gray-text">{catCompleted}/{items.length}</span>
              </div>

              <div className="space-y-2">
                {items.map(req => {
                  const isDone = completed.has(req.id)
                  return (
                    <div
                      key={req.id}
                      className={`border rounded-lg p-3 transition-all cursor-pointer ${
                        isDone
                          ? 'border-success/30 bg-success/5'
                          : req.critical
                            ? 'border-critical/20 hover:border-critical/40'
                            : 'border-klar-sand/50 hover:border-klar-orange/50'
                      }`}
                      onClick={() => toggle(req.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isDone ? 'border-success bg-success text-white' : 'border-gray-300'
                        }`}>
                          {isDone && <span className="text-[10px]">✓</span>}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className={`text-sm ${isDone ? 'text-success line-through opacity-70' : 'text-klar-blue'}`}>
                              {req.label}
                            </p>
                            {req.critical && !isDone && (
                              <span className="text-[9px] bg-critical/10 text-critical px-1.5 py-0.5 rounded-full font-medium">Obligatorio</span>
                            )}
                          </div>
                          {!isDone && (
                            <p className="text-xs text-klar-gray-text mt-1">
                              ⏱️ ~{req.estimatedDays} día{req.estimatedDays !== 1 ? 's' : ''} • {req.tip}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}

        {/* Action plan for missing items */}
        {missingCritical.length > 0 && (
          <div className="mt-8 bg-warning/5 border border-warning/20 rounded-klar p-5">
            <h3 className="text-sm font-semibold text-klar-blue mb-3">📋 Tu plan de acción (por urgencia)</h3>
            <ol className="space-y-2">
              {missingCritical
                .sort((a, b) => b.estimatedDays - a.estimatedDays)
                .map((req, i) => (
                  <li key={req.id} className="flex items-start gap-2 text-sm text-klar-gray-text">
                    <span className="font-bold text-klar-orange flex-shrink-0">{i + 1}.</span>
                    <span>
                      <strong className="text-klar-blue">{req.label}</strong>
                      <span className="text-xs text-critical ml-2">(~{req.estimatedDays} días)</span>
                    </span>
                  </li>
                ))}
            </ol>
            <p className="text-xs text-klar-gray-text mt-4 italic">
              Ordenados del que más tarda al más rápido. Empieza por arriba.
            </p>
          </div>
        )}

        {/* Links */}
        <div className="mt-8 flex flex-col gap-2">
          <Link href="/checklist" className="text-sm text-klar-orange font-medium hover:underline">
            📋 Ver checklist detallada con ejemplos →
          </Link>
          <Link href="/roadmap" className="text-sm text-klar-orange font-medium hover:underline">
            🗺️ Ver mi hoja de ruta completa →
          </Link>
          <Link href="/calculadora" className="text-sm text-klar-orange font-medium hover:underline">
            🧮 Calcular cuánto dinero necesito →
          </Link>
        </div>
      </div>
    </main>
  )
}
