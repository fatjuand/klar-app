'use client'

import { useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import ExploreMore from '@/components/ExploreMore'
import Link from 'next/link'

interface Milestone {
  id: string
  title: string
  description: string
  target_date: string
  days_before: number
  is_critical: boolean
  tip: string
  is_overdue: boolean
  is_upcoming: boolean
}

interface Alert {
  type: 'success' | 'info' | 'warning' | 'critical'
  icon: string
  message: string
}

interface TimelineData {
  appointment_date: string
  days_remaining: number
  phase: { id: string; name: string; description: string; color: string }
  milestones: Milestone[]
  alerts: Alert[]
  next_action: { title: string; description: string; urgency: string }
}

export default function TimelinePage() {
  const [appointmentDate, setAppointmentDate] = useLocalStorage<string>('klar_appointment_date', '')
  const [timeline, setTimeline] = useState<TimelineData | null>(null)
  const [loading, setLoading] = useState(false)
  const [inputDate, setInputDate] = useState(appointmentDate)

  const loadTimeline = async (dateStr: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/timeline/?appointment_date=${dateStr}`)
      if (res.ok) {
        const data = await res.json()
        setTimeline(data)
        setAppointmentDate(dateStr)
      }
    } catch {
      console.error('Error loading timeline')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputDate) loadTimeline(inputDate)
  }

  // Auto-load if we have a saved date
  if (appointmentDate && !timeline && !loading) {
    loadTimeline(appointmentDate)
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Tu Cuenta Regresiva
        </h1>
        <p className="text-klar-gray-text mb-8">
          Ingresa la fecha de tu cita y te mostramos exactamente qué debes hacer en cada momento. Sin sorpresas el día de la cita.
        </p>

        {/* Date input */}
        <form onSubmit={handleSubmit} className="mb-8">
          <label htmlFor="appointment-date" className="block text-sm font-medium text-klar-blue mb-2">
            ¿Cuándo es tu cita en la embajada?
          </label>
          <div className="flex gap-3">
            <input
              id="appointment-date"
              type="date"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm"
            />
            <button
              type="submit"
              disabled={!inputDate || loading}
              className="bg-klar-orange text-white font-medium px-6 py-3 rounded-klar hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              {loading ? '...' : 'Ver mi plan'}
            </button>
          </div>
          <p className="text-xs text-klar-gray-text mt-2">
            Si aún no tienes cita, pon la fecha estimada. Podrás cambiarla después.
          </p>
        </form>

        {/* Timeline content */}
        {timeline && (
          <>
            {/* Phase + Countdown */}
            <div className={`rounded-klar p-6 mb-6 ${
              timeline.phase.color === 'success' ? 'bg-success/10 border border-success/30' :
              timeline.phase.color === 'warning' ? 'bg-warning/10 border border-warning/30' :
              timeline.phase.color === 'critical' ? 'bg-critical/10 border border-critical/30' :
              'bg-info/10 border border-info/30'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold uppercase ${
                  timeline.phase.color === 'success' ? 'text-success' :
                  timeline.phase.color === 'warning' ? 'text-warning' :
                  timeline.phase.color === 'critical' ? 'text-critical' :
                  'text-info'
                }`}>
                  {timeline.phase.name}
                </span>
                <span className="text-2xl font-bold text-klar-blue">
                  {timeline.days_remaining > 0 ? `${timeline.days_remaining} días` : 'Cita pasada'}
                </span>
              </div>
              <p className="text-sm text-klar-gray-text">{timeline.phase.description}</p>
            </div>

            {/* Alerts */}
            {timeline.alerts.length > 0 && (
              <div className="space-y-3 mb-8">
                {timeline.alerts.map((alert, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-klar border-l-4 ${
                      alert.type === 'critical' ? 'bg-critical/5 border-critical' :
                      alert.type === 'warning' ? 'bg-warning/5 border-warning' :
                      alert.type === 'success' ? 'bg-success/5 border-success' :
                      'bg-info/5 border-info'
                    }`}
                  >
                    <p className="text-sm text-klar-blue">
                      <span className="mr-2">{alert.icon}</span>
                      {alert.message}
                    </p>
                    {alert.type === 'warning' && (
                      <Link href="/roadmap" className="text-xs text-klar-orange font-medium hover:underline mt-2 inline-block">
                        → Ir a mi hoja de ruta
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Next action */}
            <div className="bg-klar-orange/5 border border-klar-orange/20 rounded-klar p-5 mb-8">
              <p className="text-xs font-semibold text-klar-orange uppercase mb-1">Tu próxima acción:</p>
              <p className="text-klar-blue font-semibold">{timeline.next_action.title}</p>
              <p className="text-sm text-klar-gray-text mt-1">{timeline.next_action.description}</p>
            </div>

            {/* Milestones */}
            <h2 className="text-lg font-semibold text-klar-blue mb-4">
              Tareas antes de tu cita
            </h2>
            <div className="space-y-3">
              {timeline.milestones.map((milestone) => (
                <MilestoneCard key={milestone.id} milestone={milestone} />
              ))}
            </div>

            {/* Links */}
            <div className="mt-8 flex gap-3">
              <Link
                href="/checklist"
                className="flex-1 text-center bg-klar-blue text-white font-medium px-4 py-3 rounded-klar hover:bg-blue-900 transition-colors text-sm"
              >
                Ver checklist completa
              </Link>
              <Link
                href="/finance"
                className="flex-1 text-center border border-klar-sand/50 text-klar-blue font-medium px-4 py-3 rounded-klar hover:bg-klar-sand/20 transition-colors text-sm"
              >
                Plan financiero
              </Link>
            </div>
          </>
        )}

        <ExploreMore currentPage="/timeline" className="mt-8" />
      </div>
    </main>
  )
}

function MilestoneCard({ milestone }: { milestone: Milestone }) {
  const targetDate = new Date(milestone.target_date + 'T00:00:00')
  const formattedDate = targetDate.toLocaleDateString('es', { day: 'numeric', month: 'short' })

  return (
    <div className={`border rounded-klar p-4 ${
      milestone.is_overdue ? 'border-critical/30 bg-critical/5' :
      milestone.is_upcoming ? 'border-warning/30 bg-warning/5' :
      'border-klar-sand/50'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-medium text-sm text-klar-blue">{milestone.title}</p>
            {milestone.is_overdue && (
              <span className="text-xs bg-critical/10 text-critical px-2 py-0.5 rounded-full font-medium">
                VENCIDO
              </span>
            )}
            {milestone.is_upcoming && !milestone.is_overdue && (
              <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded-full font-medium">
                ESTA SEMANA
              </span>
            )}
          </div>
          <p className="text-xs text-klar-gray-text mt-1">{milestone.description}</p>
          <p className="text-xs text-klar-orange mt-2">💡 {milestone.tip}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xs font-semibold text-klar-blue">{formattedDate}</p>
          <p className="text-xs text-klar-gray-text">{milestone.days_before}d antes</p>
        </div>
      </div>
    </div>
  )
}
