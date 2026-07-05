'use client'

import { useState, useEffect } from 'react'

const MOTIVATION_MESSAGES = [
  {
    id: 1,
    message: "Sabemos que dejaste mucho atrás. Cada paso que completas te acerca a darle un mejor futuro a los tuyos.",
    context: "general",
  },
  {
    id: 2,
    message: "Migrar no es solo papeles. Es valentía. Es amor por tu familia. Y hoy estás un paso más cerca.",
    context: "general",
  },
  {
    id: 3,
    message: "Miles ya lo lograron. Tú también puedes. Lo difícil no es el proceso — es dar el primer paso. Y ya lo diste.",
    context: "general",
  },
  {
    id: 4,
    message: "Este proceso es largo. Pero cada documento que preparas, cada paso que marcas, es una prueba de que vas en serio.",
    context: "roadmap",
  },
  {
    id: 5,
    message: "¿Sientes que es mucho? Es normal. Respira. Mira cuánto has avanzado. No estás donde empezaste.",
    context: "roadmap",
  },
  {
    id: 6,
    message: "Tu sacrificio de hoy es la libertad de mañana. Cada euro que ahorras, cada documento que preparas, cuenta.",
    context: "finance",
  },
  {
    id: 7,
    message: "No estás solo en esto. Hay una comunidad entera de personas que pasaron por lo mismo — y lo lograron.",
    context: "general",
  },
  {
    id: 8,
    message: "La incertidumbre es lo más difícil. Pero mira: sabes exactamente en qué paso estás y qué sigue. Eso ya es mucho.",
    context: "roadmap",
  },
]

interface MotivationCardProps {
  context?: 'general' | 'roadmap' | 'finance'
  className?: string
}

export default function MotivationCard({ context = 'general', className = '' }: MotivationCardProps) {
  const [message, setMessage] = useState<typeof MOTIVATION_MESSAGES[0] | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Pick a random message matching the context
    const matching = MOTIVATION_MESSAGES.filter(
      m => m.context === context || m.context === 'general'
    )
    const random = matching[Math.floor(Math.random() * matching.length)]
    setMessage(random)
  }, [context])

  if (!message || dismissed) return null

  return (
    <div className={`bg-gradient-to-r from-klar-blue/5 to-klar-orange/5 border border-klar-blue/10 rounded-klar p-5 relative ${className}`}>
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-2 right-3 text-klar-gray-text hover:text-klar-blue text-xs"
        aria-label="Cerrar"
      >
        ✕
      </button>
      <p className="text-sm text-klar-blue leading-relaxed pr-6">
        💛 {message.message}
      </p>
    </div>
  )
}
