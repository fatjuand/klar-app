'use client'

import { useEffect, useState, useRef } from 'react'
import { getRoadmapSteps, type Step } from '@/services/api'
import { useRoadmapProgress } from '@/hooks/useProgress'
import { SkeletonRoadmap } from '@/components/Skeleton'
import MotivationCard from '@/components/MotivationCard'
import ExploreMore from '@/components/ExploreMore'
import PageHero from '@/components/PageHero'
import Link from 'next/link'

export default function RoadmapPage() {
  const [steps, setSteps] = useState<Step[]>([])
  const { completedSteps, toggleStep } = useRoadmapProgress()
  const [expandedStep, setExpandedStep] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const stepsRef = useRef<Map<number, HTMLDivElement>>(new Map())
  const hasScrolled = useRef(false)

  useEffect(() => {
    async function loadSteps() {
      try {
        const data = await getRoadmapSteps('chancenkarte')
        setSteps(data.steps)
      } catch {
        console.error('Error loading roadmap')
      } finally {
        setLoading(false)
      }
    }
    loadSteps()
  }, [])

  // Auto-scroll to first incomplete step when steps load
  useEffect(() => {
    if (steps.length === 0 || hasScrolled.current) return
    if (completedSteps.size === 0) return // don't scroll if nothing completed

    const firstIncomplete = steps.find(s => !completedSteps.has(s.id))
    if (firstIncomplete) {
      const el = stepsRef.current.get(firstIncomplete.id)
      if (el) {
        // Small delay to ensure DOM is settled
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 300)
        hasScrolled.current = true
      }
    }
  }, [steps, completedSteps])

  const toggleComplete = (stepId: number) => {
    toggleStep(stepId)
  }

  const progress = steps.length > 0
    ? Math.round((completedSteps.size / steps.length) * 100)
    : 0

  if (loading && steps.length === 0) {
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="h-4 w-16 bg-klar-sand/50 rounded animate-pulse mb-6" />
          <div className="h-8 w-64 bg-klar-sand/50 rounded animate-pulse mb-2" />
          <div className="h-4 w-80 bg-klar-sand/50 rounded animate-pulse mb-8" />
          <SkeletonRoadmap />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <PageHero page="/roadmap" title="Tu Hoja de Ruta — Chancenkarte" subtitle="12 pasos hasta Alemania. Marca los que vayas completando." />

        {/* Credibility badge */}
        <div className="flex items-center gap-2 mb-6 text-xs text-klar-mint-strong">
          <span>✓</span>
          <span>Información basada en fuentes oficiales del gobierno alemán — verificada y actualizada 2026</span>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-klar-gray-text">{completedSteps.size} de {steps.length} completados</span>
            <span className="font-medium text-klar-blue">{progress}%</span>
          </div>
          <div className="w-full h-3 bg-klar-sand/50 rounded-full">
            <div
              className="h-3 bg-success rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Motivation */}
        <MotivationCard context="roadmap" className="mb-6" />

        {/* Legend */}
        <details className="mb-6 text-xs">
          <summary className="text-klar-gray-text cursor-pointer hover:text-klar-blue">
            ℹ️ ¿Qué significan los íconos?
          </summary>
          <div className="mt-2 bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-3 space-y-1.5">
            <p><span className="inline-flex w-5 h-5 rounded-full border-2 border-success bg-success text-white items-center justify-center text-[10px] mr-2">✓</span> <strong>Completado</strong> — ya hiciste este paso</p>
            <p><span className="inline-flex w-5 h-5 rounded-full border-2 border-gray-300 items-center justify-center text-[10px] mr-2">○</span> <strong>Pendiente</strong> — listo para marcar cuando lo hagas</p>
            <p><span className="inline-flex w-5 h-5 rounded-full border-2 border-gray-200 bg-gray-50 items-center justify-center text-[10px] mr-2">🔒</span> <strong>Bloqueado</strong> — necesitas completar pasos previos primero</p>
            <p><span className="text-warning mr-2">⚠️</span> <strong>Alerta importante</strong> — información crítica que no puedes ignorar</p>
            <p><span className="text-critical mr-2">✗</span> <strong>Error común</strong> — algo que mucha gente hace mal</p>
            <p><span className="text-success mr-2">•</span> <strong>Consejo</strong> — tip que te ahorra tiempo o dinero</p>
          </div>
        </details>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step) => {
            const isCompleted = completedSteps.has(step.id)
            const isExpanded = expandedStep === step.id

            // Check if dependencies are met
            const deps = step.depends_on
              ? Array.isArray(step.depends_on) ? step.depends_on : [step.depends_on]
              : []
            const depsComplete = deps.every(depId => completedSteps.has(depId))
            const isBlocked = deps.length > 0 && !depsComplete

            return (
              <div
                key={step.id}
                ref={(el) => { if (el) stepsRef.current.set(step.id, el) }}
                className={`border rounded-klar transition-all ${
                  isCompleted && !isBlocked
                    ? 'border-success/30 bg-success/5'
                    : isCompleted && isBlocked
                      ? 'border-warning/30 bg-warning/5'
                      : isBlocked
                        ? 'border-klar-sand/30 opacity-75'
                        : 'border-klar-sand/50 hover:border-klar-orange/50'
                }`}
              >
                {/* Step header */}
                <div className="flex items-center gap-3 p-4">
                  {/* Checkbox */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      if (isBlocked && !isCompleted) return
                      toggleComplete(step.id)
                    }}
                    disabled={isBlocked && !isCompleted}
                    title={isBlocked && !isCompleted ? `Completa primero: paso${deps.length > 1 ? 's' : ''} ${deps.join(', ')}` : isBlocked && isCompleted ? 'Paso anterior pendiente — toca para desmarcar' : undefined}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      isCompleted && !isBlocked
                        ? 'border-success bg-success text-white'
                        : isCompleted && isBlocked
                          ? 'border-warning bg-warning text-white'
                          : isBlocked
                            ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
                            : 'border-gray-300 hover:border-klar-orange'
                    }`}
                  >
                    {isCompleted && <span className="text-xs">✓</span>}
                    {isBlocked && !isCompleted && <span className="text-[10px] text-gray-300">🔒</span>}
                  </button>

                  {/* Title — entire row is clickable to expand */}
                  <button
                    onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                    className="flex-1 text-left flex items-center justify-between"
                  >
                    <div>
                      <p className={`font-medium ${isCompleted && !isBlocked ? 'text-success line-through opacity-70' : isCompleted && isBlocked ? 'text-warning line-through' : isBlocked ? 'text-klar-gray-text' : 'text-klar-blue'}`}>
                        {step.id}. {step.title}
                      </p>
                      <p className="text-xs text-klar-gray-text mt-0.5">
                        {isBlocked && !isCompleted
                          ? `⏳ Requiere paso${deps.length > 1 ? 's' : ''} ${deps.join(', ')}`
                          : isBlocked && isCompleted
                            ? `⚠️ Completa primero paso${deps.length > 1 ? 's' : ''} ${deps.join(', ')}`
                            : `~${step.estimated_days} días`
                        }
                      </p>
                    </div>

                    {/* Expand arrow */}
                    <span className="text-klar-gray-text text-sm ml-2">
                      {isExpanded ? '▼' : '▶'}
                    </span>
                  </button>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-klar-sand/30 pt-3">
                    <p className="text-sm text-klar-gray-text mb-4">{step.description}</p>

                    {/* Explicit mark button inside expanded content */}
                    {!(isBlocked && !isCompleted) && (
                      <button
                        onClick={() => toggleComplete(step.id)}
                        className={`mb-4 w-full py-2.5 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                          isCompleted
                            ? 'bg-success/10 border border-success/30 text-success hover:bg-success/20'
                            : 'bg-klar-orange/10 border border-klar-orange/30 text-klar-orange hover:bg-klar-orange/20'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <span>✓</span>
                            <span>Revisado — toca para desmarcar</span>
                          </>
                        ) : (
                          <>
                            <span>○</span>
                            <span>Marcar como revisado</span>
                          </>
                        )}
                      </button>
                    )}

                    {/* Sub-items checklist */}
                    {step.sub_items && step.sub_items.length > 0 && (
                      <div className="mb-4 bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Documentos</p>
                        <ul className="space-y-2">
                          {step.sub_items.map((item) => (
                            <li key={item.id} className="flex items-start gap-2 text-sm text-klar-gray-text">
                              <span className="mt-0.5 flex-shrink-0">
                                {item.critical ? (
                                  <span className="text-critical text-xs">⚠️</span>
                                ) : (
                                  <span className="text-klar-gray-text">○</span>
                                )}
                              </span>
                              <span>{item.label}</span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/checklist"
                          className="inline-block mt-3 text-xs text-klar-orange font-medium hover:underline"
                        >
                          Ver checklist completa con detalles →
                        </Link>
                      </div>
                    )}

                    {/* Appointment guide (step 5) */}
                    {step.appointment_guide && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">📋 Guía paso a paso</p>
                        <p className="text-sm text-klar-gray-text mb-3">{step.appointment_guide.intro}</p>
                        <div className="space-y-3">
                          {step.appointment_guide.portals.map((portal) => (
                            <details key={portal.country} className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg">
                              <summary className="px-3 py-2 cursor-pointer text-sm font-medium text-klar-blue hover:bg-klar-sand/20 rounded-lg">
                                🇩🇪 {portal.country} — <span className="text-klar-gray-text font-normal">{portal.platform}</span>
                              </summary>
                              <div className="px-3 pb-3">
                                <ol className="list-decimal list-inside space-y-1 mt-2">
                                  {portal.steps.map((s, i) => (
                                    <li key={i} className="text-sm text-klar-gray-text">{s}</li>
                                  ))}
                                </ol>
                                {portal.tip && (
                                  <p className="text-xs text-warning font-medium mt-2">{portal.tip}</p>
                                )}
                              </div>
                            </details>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Blocked account guide (step 6) */}
                    {step.blocked_account_guide && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">💰 Guía por país</p>
                        <p className="text-sm text-klar-gray-text mb-3">{step.blocked_account_guide.intro}</p>

                        {/* Providers */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {step.blocked_account_guide.providers.map((prov) => (
                            <a
                              key={prov.name}
                              href={prov.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-2 text-center hover:border-klar-orange/50 transition-colors"
                            >
                              <p className="text-sm font-medium text-klar-blue">{prov.name}</p>
                              <p className="text-xs text-klar-gray-text">{prov.fee}</p>
                            </a>
                          ))}
                        </div>
                        <p className="text-[10px] text-klar-gray-text mb-3 italic">
                          Información referencial. Klar no tiene afiliación comercial con estos proveedores ni recibe comisiones. Verifica precios y condiciones directamente en sus sitios oficiales.
                        </p>

                        {/* Country guides */}
                        <div className="space-y-2">
                          {step.blocked_account_guide.by_country.map((guide) => (
                            <details key={guide.country} className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg">
                              <summary className="px-3 py-2 cursor-pointer text-sm font-medium text-klar-blue hover:bg-klar-sand/20 rounded-lg">
                                {guide.country} — <span className="text-klar-gray-text font-normal">{guide.transfer_method}</span>
                              </summary>
                              <div className="px-3 pb-3">
                                <ol className="list-decimal list-inside space-y-1 mt-2">
                                  {guide.steps.map((s, i) => (
                                    <li key={i} className="text-sm text-klar-gray-text">{s}</li>
                                  ))}
                                </ol>
                                {guide.warnings.length > 0 && (
                                  <div className="mt-2 space-y-1">
                                    {guide.warnings.map((w, i) => (
                                      <p key={i} className="text-xs text-warning">{w}</p>
                                    ))}
                                  </div>
                                )}
                                {guide.tip && (
                                  <p className="text-xs text-success font-medium mt-2">💡 {guide.tip}</p>
                                )}
                              </div>
                            </details>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Rejection guide (step 10) */}
                    {(step as any).rejection_guide && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">🚨 ¿Y si me rechazan la visa?</p>
                        <p className="text-sm text-klar-gray-text mb-3">{(step as any).rejection_guide.intro}</p>

                        <div className="space-y-2 mb-4">
                          {(step as any).rejection_guide.options.map((opt: any, i: number) => (
                            <div key={i} className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3">
                              <p className="text-sm font-medium text-klar-blue">{opt.title}</p>
                              <p className="text-xs text-klar-gray-text mt-1">{opt.detail}</p>
                            </div>
                          ))}
                        </div>

                        {/* Emotional support */}
                        <div className="bg-info/5 border-l-4 border-info p-3 rounded mb-3">
                          <p className="text-sm text-klar-blue leading-relaxed">{(step as any).rejection_guide.emotional}</p>
                        </div>

                        {/* Legal disclaimer */}
                        <p className="text-[10px] text-klar-gray-text italic">
                          {(step as any).rejection_guide.disclaimer}
                        </p>
                      </div>
                    )}

                    {/* Arrival guide (step 12) */}
                    {step.arrival_guide && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">🇩🇪 Guía de llegada</p>
                        <p className="text-sm text-klar-gray-text mb-3">{step.arrival_guide.intro}</p>

                        {/* Universal steps timeline */}
                        <div className="space-y-2 mb-4">
                          {step.arrival_guide.universal_steps.map((arrStep) => (
                            <details key={arrStep.order} className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg">
                              <summary className="px-3 py-2 cursor-pointer text-sm font-medium text-klar-blue hover:bg-klar-sand/20 rounded-lg">
                                {arrStep.order}. {arrStep.task} — <span className="text-critical text-xs font-normal">{arrStep.deadline}</span>
                              </summary>
                              <div className="px-3 pb-3 mt-2">
                                <p className="text-sm text-klar-gray-text mb-2">{arrStep.what}</p>
                                {arrStep.requires && (
                                  <div className="mb-2">
                                    <p className="text-xs font-semibold text-klar-blue">Necesitas:</p>
                                    <ul className="list-disc list-inside text-xs text-klar-gray-text">
                                      {arrStep.requires.map((r, i) => <li key={i}>{r}</li>)}
                                    </ul>
                                  </div>
                                )}
                                {arrStep.unlocks && (
                                  <div className="mb-2">
                                    <p className="text-xs font-semibold text-success">Desbloquea:</p>
                                    <ul className="list-disc list-inside text-xs text-klar-gray-text">
                                      {arrStep.unlocks.map((u, i) => <li key={i}>{u}</li>)}
                                    </ul>
                                  </div>
                                )}
                                <p className="text-xs text-success font-medium mt-1">💡 {arrStep.tip}</p>
                              </div>
                            </details>
                          ))}
                        </div>

                        {/* By nationality — user selects their country */}
                        <div className="mb-4">
                          <label className="text-xs font-semibold text-klar-blue uppercase mb-2 block">📋 Información para tu país</label>
                          <select
                            className="w-full px-3 py-2 border border-klar-sand/50 rounded-lg text-sm focus:outline-none focus:border-klar-orange bg-white mb-3"
                            defaultValue=""
                            onChange={(e) => {
                              const el = document.getElementById(`nat-info-${step.id}`)
                              if (el) el.dataset.selected = e.target.value
                              // Force re-render by toggling a class
                              el?.querySelectorAll('[data-nat]').forEach(n => {
                                (n as HTMLElement).style.display = (n as HTMLElement).dataset.nat === e.target.value ? 'block' : 'none'
                              })
                            }}
                          >
                            <option value="" disabled>Selecciona tu nacionalidad</option>
                            {step.arrival_guide.by_nationality.map((nat) => (
                              <option key={nat.country} value={nat.country}>{nat.country}</option>
                            ))}
                          </select>
                          <div id={`nat-info-${step.id}`}>
                            {step.arrival_guide.by_nationality.map((nat) => (
                              <div key={nat.country} data-nat={nat.country} style={{ display: 'none' }}>
                                <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-lg p-3 space-y-2">
                                  <ul className="space-y-1">
                                    {nat.specific_notes.map((note, i) => (
                                      <li key={i} className="text-sm text-klar-gray-text flex gap-2">
                                        <span className="text-klar-orange flex-shrink-0">•</span>
                                        {note}
                                      </li>
                                    ))}
                                  </ul>
                                  <div className="bg-info/5 border-l-2 border-info p-2 rounded text-xs">
                                    <p className="font-medium text-klar-blue mb-1">Seguridad social:</p>
                                    <p className="text-klar-gray-text">{nat.social_security}</p>
                                  </div>
                                  <div className="bg-warning/5 border-l-2 border-warning p-2 rounded text-xs">
                                    <p className="font-medium text-klar-blue mb-1">Impuestos:</p>
                                    <p className="text-klar-gray-text">{nat.tax_implications}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Critical warning */}
                    {step.critical_warning && (
                      <div className="bg-warning/10 border-l-4 border-warning p-3 rounded mb-4">
                        <p className="text-sm font-medium text-klar-blue">⚠️ {step.critical_warning}</p>
                      </div>
                    )}

                    {/* Tips */}
                    {step.tips.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Consejos</p>
                        <ul className="space-y-1">
                          {step.tips.map((tip, i) => (
                            <li key={i} className="text-sm text-klar-gray-text flex gap-2">
                              <span className="text-success">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Common mistakes */}
                    {step.common_mistakes.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-critical uppercase mb-2">Errores comunes</p>
                        <ul className="space-y-1">
                          {step.common_mistakes.map((mistake, i) => (
                            <li key={i} className="text-sm text-klar-gray-text flex gap-2">
                              <span className="text-critical">✗</span>
                              {mistake}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Contextual links per step */}
                    {step.id === 2 && (
                      <div className="flex flex-col gap-2 mt-4">
                        <Link
                          href="/anabin"
                          className="inline-block text-sm text-klar-orange font-medium hover:underline"
                        >
                          🔍 Buscar mi universidad en Anabin →
                        </Link>
                        <Link
                          href="/validar-diploma"
                          className="inline-block text-sm text-klar-orange font-medium hover:underline"
                        >
                          📄 Validar mi diploma con IA →
                        </Link>
                      </div>
                    )}
                    {step.id === 5 && (
                      <Link
                        href="/citas"
                        className="inline-block mt-4 text-sm text-klar-orange font-medium hover:underline"
                      >
                        📅 Ver alertas de citas disponibles →
                      </Link>
                    )}
                    {step.id === 8 && (
                      <Link
                        href="/checklist"
                        className="inline-block mt-4 text-sm text-klar-orange font-medium hover:underline"
                      >
                        Ver checklist completa para la cita →
                      </Link>
                    )}
                    {step.id === 11 && (
                      <div className="flex flex-col gap-2 mt-4">
                        <Link
                          href="/calculadora"
                          className="inline-block text-sm text-klar-orange font-medium hover:underline"
                        >
                          🧮 Calcular cuánto me costará el viaje →
                        </Link>
                        <Link
                          href="/finance"
                          className="inline-block text-sm text-klar-orange font-medium hover:underline"
                        >
                          💰 Ver plan financiero completo →
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Completion message + next actions */}
        {progress === 100 && (
          <div className="mt-8 bg-success/10 border border-success/30 rounded-klar p-6 text-center">
            <p className="text-lg font-semibold text-klar-blue">¡Checklist completa!</p>
            <p className="text-sm text-klar-gray-text mt-1 mb-6">Cada paso, bien hecho. Pero tu camino no termina aquí.</p>

            <div className="grid grid-cols-1 gap-3 text-left">
              <Link
                href="/finance"
                className="flex items-center gap-3 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
              >
                <span className="text-xl">💰</span>
                <div>
                  <p className="text-sm font-medium text-klar-blue">Plan financiero</p>
                  <p className="text-xs text-klar-gray-text">Revisa tu presupuesto y timeline de gastos</p>
                </div>
              </Link>

              <Link
                href="/empleo"
                className="flex items-center gap-3 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
              >
                <span className="text-xl">💼</span>
                <div>
                  <p className="text-sm font-medium text-klar-blue">Búsqueda de empleo</p>
                  <p className="text-xs text-klar-gray-text">Plataformas, salarios y cómo adaptar tu CV</p>
                </div>
              </Link>

              <Link
                href="/checklist"
                className="flex items-center gap-3 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
              >
                <span className="text-xl">📋</span>
                <div>
                  <p className="text-sm font-medium text-klar-blue">Checklist de documentos</p>
                  <p className="text-xs text-klar-gray-text">Verifica que tienes todo para la cita</p>
                </div>
              </Link>

              <Link
                href="/faq"
                className="flex items-center gap-3 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
              >
                <span className="text-xl">❓</span>
                <div>
                  <p className="text-sm font-medium text-klar-blue">Preguntas frecuentes</p>
                  <p className="text-xs text-klar-gray-text">Resuelve dudas sobre el proceso</p>
                </div>
              </Link>

              <Link
                href="/calculadora"
                className="flex items-center gap-3 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
              >
                <span className="text-xl">🧮</span>
                <div>
                  <p className="text-sm font-medium text-klar-blue">Calculadora de costos</p>
                  <p className="text-xs text-klar-gray-text">Calcula cuánto necesitas en total</p>
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* Always show explore more at the bottom */}
        <ExploreMore currentPage="/roadmap" className="mt-8" />
      </div>
    </main>
  )
}
