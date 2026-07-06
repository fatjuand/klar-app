'use client'

import Link from 'next/link'
import { useVisaProgress, useRoadmapProgress, useChecklistProgress } from '@/hooks/useProgress'

export default function ProfilePage() {
  const { result: visaResult } = useVisaProgress()
  const { completedSteps } = useRoadmapProgress()
  const { checkedItems } = useChecklistProgress()

  const roadmapProgress = Math.round((completedSteps.size / 12) * 100)
  const checklistProgress = Math.round((checkedItems.size / 12) * 100)

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Mi proceso migratorio
        </h1>
        <p className="text-klar-gray-text mb-8">
          Tu resumen personalizado. Todo en un lugar.
        </p>

        {/* Visa result summary */}
        <div className="border border-klar-sand/50 rounded-klar p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-klar-blue">Mi Visa</h2>
            <Link href="/visa-selector" className="text-xs text-klar-orange hover:underline">
              {visaResult ? 'Volver a evaluar' : 'Descubrir mi visa'}
            </Link>
          </div>
          {visaResult ? (
            <div className="bg-klar-gray-bg rounded-lg p-4">
              <p className="font-bold text-klar-blue">{visaResult.primary.visa_name}</p>
              <p className="text-sm text-klar-gray-text mt-1">
                {visaResult.total_points} puntos — {visaResult.primary.is_eligible ? 'Elegible ✓' : `Necesitas ${visaResult.primary.min_score_required} puntos`}
              </p>
              {!visaResult.primary.is_eligible && (
                <p className="text-xs text-warning mt-2">
                  Te faltan {visaResult.primary.min_score_required - visaResult.total_points} puntos.
                  Revisa las opciones para sumar puntos en la hoja de ruta.
                </p>
              )}
            </div>
          ) : (
            <div className="bg-klar-gray-bg rounded-lg p-4 text-center">
              <p className="text-klar-gray-text text-sm">Aún no has evaluado tu visa</p>
              <Link
                href="/visa-selector"
                className="inline-block mt-2 text-sm text-klar-orange font-medium hover:underline"
              >
                Empezar evaluación →
              </Link>
            </div>
          )}
        </div>

        {/* Quick access cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <QuickCard
            href="/roadmap"
            icon="🗺️"
            title="Mi Hoja de Ruta"
            subtitle={`12 pasos — ${completedSteps.size} completados`}
            progress={roadmapProgress}
          />
          <QuickCard
            href="/checklist"
            icon="✅"
            title="Documentos"
            subtitle={`${checkedItems.size} de 12 listos`}
            progress={checklistProgress}
          />
          <QuickCard
            href="/finance"
            icon="💰"
            title="Plan Financiero"
            subtitle="€13.5k - €16k estimado"
            progress={0}
          />
          <QuickCard
            href="/faq"
            icon="❓"
            title="FAQ"
            subtitle="10 respuestas disponibles"
            progress={100}
          />
        </div>

        {/* Next action */}
        <div className="bg-klar-orange/5 border border-klar-orange/20 rounded-klar p-6">
          <p className="text-sm font-medium text-klar-orange mb-1">Siguiente acción recomendada:</p>
          {!visaResult ? (
            <>
              <p className="text-klar-blue font-semibold">
                Evalúa qué visa te corresponde
              </p>
              <p className="text-xs text-klar-gray-text mt-1">
                Es el primer paso — toma 2 minutos.
              </p>
              <Link
                href="/visa-selector"
                className="inline-block mt-3 text-sm text-klar-orange font-medium hover:underline"
              >
                Ir al selector de visa →
              </Link>
            </>
          ) : completedSteps.size === 0 ? (
            <>
              <p className="text-klar-blue font-semibold">
                Comienza tu hoja de ruta — marca tu primer paso
              </p>
              <p className="text-xs text-klar-gray-text mt-1">
                Ya sabes tu visa. Ahora sigue el camino paso a paso.
              </p>
              <Link
                href="/roadmap"
                className="inline-block mt-3 text-sm text-klar-orange font-medium hover:underline"
              >
                Ir a la hoja de ruta →
              </Link>
            </>
          ) : (
            <>
              <p className="text-klar-blue font-semibold">
                Sigue con el paso {completedSteps.size + 1} de tu hoja de ruta
              </p>
              <p className="text-xs text-klar-gray-text mt-1">
                Llevas {completedSteps.size} de 12 — {roadmapProgress}% completado.
              </p>
              <Link
                href="/roadmap"
                className="inline-block mt-3 text-sm text-klar-orange font-medium hover:underline"
              >
                Continuar hoja de ruta →
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  )
}

function QuickCard({
  href,
  icon,
  title,
  subtitle,
  progress,
}: {
  href: string
  icon: string
  title: string
  subtitle: string
  progress: number
}) {
  return (
    <Link
      href={href}
      className="border border-klar-sand/50 rounded-klar p-4 hover:border-klar-orange/50 hover:shadow-sm transition-all"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="font-medium text-sm text-klar-blue">{title}</p>
          <p className="text-xs text-klar-gray-text">{subtitle}</p>
        </div>
      </div>
      {progress > 0 && progress < 100 && (
        <div className="w-full h-1.5 bg-klar-sand/50 rounded-full">
          <div
            className="h-1.5 bg-success rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {progress === 100 && (
        <p className="text-xs text-success font-medium">✓ Completo</p>
      )}
    </Link>
  )
}
