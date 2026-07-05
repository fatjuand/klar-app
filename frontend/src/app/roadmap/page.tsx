'use client'

import { useEffect, useState } from 'react'
import { getRoadmapSteps, type Step } from '@/services/api'
import { useRoadmapProgress } from '@/hooks/useProgress'
import { SkeletonRoadmap } from '@/components/Skeleton'
import MotivationCard from '@/components/MotivationCard'
import Link from 'next/link'

export default function RoadmapPage() {
  const [steps, setSteps] = useState<Step[]>([])
  const { completedSteps, toggleStep } = useRoadmapProgress()
  const [expandedStep, setExpandedStep] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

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

  const toggleComplete = (stepId: number) => {
    toggleStep(stepId)
  }

  const progress = steps.length > 0
    ? Math.round((completedSteps.size / steps.length) * 100)
    : 0

  if (loading) {
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse mb-6" />
          <div className="h-8 w-64 bg-gray-200 rounded animate-pulse mb-2" />
          <div className="h-4 w-80 bg-gray-200 rounded animate-pulse mb-8" />
          <SkeletonRoadmap />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Link href="/" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Inicio
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Tu Roadmap — Chancenkarte
        </h1>
        <p className="text-klar-gray-text mb-6">
          12 pasos hasta Alemania. Marca los que vayas completando.
        </p>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-klar-gray-text">{completedSteps.size} de {steps.length} completados</span>
            <span className="font-medium text-klar-blue">{progress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full">
            <div
              className="h-3 bg-success rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Motivation */}
        <MotivationCard context="roadmap" className="mb-6" />

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step) => {
            const isCompleted = completedSteps.has(step.id)
            const isExpanded = expandedStep === step.id

            return (
              <div
                key={step.id}
                className={`border rounded-klar transition-all ${
                  isCompleted
                    ? 'border-success/30 bg-success/5'
                    : 'border-gray-200 hover:border-klar-orange/50'
                }`}
              >
                {/* Step header */}
                <div className="flex items-center gap-3 p-4">
                  {/* Checkbox */}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleComplete(step.id) }}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      isCompleted
                        ? 'border-success bg-success text-white'
                        : 'border-gray-300 hover:border-klar-orange'
                    }`}
                  >
                    {isCompleted && <span className="text-xs">✓</span>}
                  </button>

                  {/* Title — entire row is clickable to expand */}
                  <button
                    onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                    className="flex-1 text-left flex items-center justify-between"
                  >
                    <div>
                      <p className={`font-medium ${isCompleted ? 'text-success line-through opacity-70' : 'text-klar-blue'}`}>
                        {step.id}. {step.title}
                      </p>
                      <p className="text-xs text-klar-gray-text mt-0.5">
                        ~{step.estimated_days} días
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
                  <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                    <p className="text-sm text-klar-gray-text mb-4">{step.description}</p>

                    {/* Critical warning */}
                    {step.critical_warning && (
                      <div className="bg-warning/10 border-l-4 border-warning p-3 rounded mb-4">
                        <p className="text-sm font-medium text-klar-blue">⚠️ {step.critical_warning}</p>
                      </div>
                    )}

                    {/* Tips */}
                    {step.tips.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Tips</p>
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

                    {/* Checklist link for step 8 */}
                    {step.id === 8 && (
                      <Link
                        href="/checklist"
                        className="inline-block mt-4 text-sm text-klar-orange font-medium hover:underline"
                      >
                        Ver checklist completa para la cita →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Completion message */}
        {progress === 100 && (
          <div className="mt-8 bg-success/10 border border-success/30 rounded-klar p-6 text-center">
            <p className="text-lg font-semibold text-klar-blue">Checklist completa.</p>
            <p className="text-sm text-klar-gray-text mt-1">Cada paso, bien hecho.</p>
          </div>
        )}
      </div>
    </main>
  )
}
