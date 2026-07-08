'use client'

import { useRoadmapProgress, useChecklistProgress, useVisaProgress } from '@/hooks/useProgress'
import Link from 'next/link'

interface Achievement {
  id: string
  icon: string
  title: string
  description: string
  check: (data: { roadmapSteps: Set<number>; checklistItems: Set<string>; hasVisaResult: boolean }) => boolean
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_step',
    icon: '🎯',
    title: 'Primer paso',
    description: 'Completaste tu primer paso en la hoja de ruta',
    check: ({ roadmapSteps }) => roadmapSteps.size >= 1,
  },
  {
    id: 'visa_discovered',
    icon: '🧭',
    title: 'Rumbo claro',
    description: 'Descubriste qué visa te corresponde',
    check: ({ hasVisaResult }) => hasVisaResult,
  },
  {
    id: 'three_steps',
    icon: '🚶',
    title: 'En camino',
    description: 'Completaste 3 pasos de la hoja de ruta',
    check: ({ roadmapSteps }) => roadmapSteps.size >= 3,
  },
  {
    id: 'half_roadmap',
    icon: '⭐',
    title: 'Mitad del camino',
    description: 'Completaste 6 de 12 pasos — vas por la mitad',
    check: ({ roadmapSteps }) => roadmapSteps.size >= 6,
  },
  {
    id: 'documents_started',
    icon: '📄',
    title: 'Documentos en marcha',
    description: 'Marcaste tu primer documento como listo en la checklist',
    check: ({ checklistItems }) => checklistItems.size >= 1,
  },
  {
    id: 'five_documents',
    icon: '📋',
    title: 'Carpeta armándose',
    description: '5 documentos listos en tu checklist',
    check: ({ checklistItems }) => checklistItems.size >= 5,
  },
  {
    id: 'ten_steps',
    icon: '🏃',
    title: 'Recta final',
    description: 'Completaste 10 de 12 pasos — casi lo logras',
    check: ({ roadmapSteps }) => roadmapSteps.size >= 10,
  },
  {
    id: 'all_steps',
    icon: '🏆',
    title: '¡Alemania te espera!',
    description: 'Completaste los 12 pasos de la hoja de ruta',
    check: ({ roadmapSteps }) => roadmapSteps.size >= 12,
  },
  {
    id: 'all_docs',
    icon: '💎',
    title: 'Expediente impecable',
    description: 'Todos los documentos de la checklist marcados como listos',
    check: ({ checklistItems }) => checklistItems.size >= 10,
  },
]

export default function LogrosPage() {
  const { completedSteps } = useRoadmapProgress()
  const { checkedItems } = useChecklistProgress()
  const { result } = useVisaProgress()

  const data = {
    roadmapSteps: completedSteps,
    checklistItems: checkedItems,
    hasVisaResult: !!result,
  }

  const unlockedCount = ACHIEVEMENTS.filter(a => a.check(data)).length
  const totalCount = ACHIEVEMENTS.length

  // Overall progress across all sections
  const roadmapProgress = Math.round((completedSteps.size / 12) * 100)
  const checklistProgress = Math.round((checkedItems.size / 15) * 100) // approx 15 items
  const overallProgress = Math.round((roadmapProgress + checklistProgress + (result ? 100 : 0)) / 3)

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-klar-blue mb-2">Mis Logros</h1>
        <p className="text-klar-gray-text text-sm mb-8">
          Tu progreso hacia Alemania. Cada logro desbloqueado te acerca a tu meta.
        </p>

        {/* Overall progress card */}
        <div className="bg-gradient-to-br from-klar-blue to-klar-blue/80 rounded-klar p-6 mb-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/70 text-sm">Progreso total</p>
              <p className="text-3xl font-bold">{overallProgress}%</p>
            </div>
            <div className="text-4xl">
              {overallProgress === 100 ? '🏆' : overallProgress >= 75 ? '🌟' : overallProgress >= 50 ? '⭐' : overallProgress >= 25 ? '🚀' : '🌱'}
            </div>
          </div>

          {/* Section progress bars */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-white/70 mb-1">
                <span>Selector de visa</span>
                <span>{result ? '100%' : '0%'}</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-klar-orange rounded-full transition-all" style={{ width: result ? '100%' : '0%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-white/70 mb-1">
                <span>Hoja de ruta ({completedSteps.size}/12)</span>
                <span>{roadmapProgress}%</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-success rounded-full transition-all" style={{ width: `${roadmapProgress}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-white/70 mb-1">
                <span>Documentos ({checkedItems.size})</span>
                <span>{checklistProgress}%</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-warning rounded-full transition-all" style={{ width: `${Math.min(checklistProgress, 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-klar-blue">Logros desbloqueados</h2>
          <span className="text-sm text-klar-gray-text">{unlockedCount}/{totalCount}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map(achievement => {
            const unlocked = achievement.check(data)
            return (
              <div
                key={achievement.id}
                className={`border rounded-klar p-4 transition-all ${
                  unlocked
                    ? 'border-success/30 bg-success/5'
                    : 'border-klar-sand/30 opacity-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className={`text-2xl ${unlocked ? '' : 'grayscale'}`}>
                    {unlocked ? achievement.icon : '🔒'}
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${unlocked ? 'text-klar-blue' : 'text-klar-gray-text'}`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-klar-gray-text mt-0.5">{achievement.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Motivation based on progress */}
        <div className="mt-8 bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-5 text-center">
          {overallProgress === 0 ? (
            <>
              <p className="text-lg mb-2">🌱</p>
              <p className="text-sm text-klar-blue font-medium">¡Tu viaje empieza aquí!</p>
              <p className="text-xs text-klar-gray-text mt-1">Haz el selector de visa para desbloquear tu primer logro.</p>
              <Link href="/visa-selector" className="inline-block mt-3 text-sm text-klar-orange font-medium hover:underline">
                Empezar →
              </Link>
            </>
          ) : overallProgress < 50 ? (
            <>
              <p className="text-lg mb-2">🚀</p>
              <p className="text-sm text-klar-blue font-medium">Vas bien — sigue así</p>
              <p className="text-xs text-klar-gray-text mt-1">Cada paso que completas te acerca a Alemania. No te detengas.</p>
            </>
          ) : overallProgress < 100 ? (
            <>
              <p className="text-lg mb-2">⭐</p>
              <p className="text-sm text-klar-blue font-medium">¡Más de la mitad!</p>
              <p className="text-xs text-klar-gray-text mt-1">El sacrificio está valiendo. Tu familia estaría orgullosa de verte aquí.</p>
            </>
          ) : (
            <>
              <p className="text-lg mb-2">🏆</p>
              <p className="text-sm text-klar-blue font-medium">¡Lo lograste!</p>
              <p className="text-xs text-klar-gray-text mt-1">Cada paso, bien hecho. Alemania te espera.</p>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
