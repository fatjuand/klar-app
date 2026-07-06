'use client'

import Link from 'next/link'

interface ProgressBannerProps {
  currentPage: 'visa' | 'roadmap' | 'checklist' | 'finance' | 'faq'
}

const FLOW_STEPS = [
  { id: 'visa', label: '1. Elige tu visa', href: '/visa-selector' },
  { id: 'roadmap', label: '2. Tu hoja de ruta', href: '/roadmap' },
  { id: 'checklist', label: '3. Documentos', href: '/checklist' },
  { id: 'finance', label: '4. Finanzas', href: '/finance' },
  { id: 'faq', label: '5. Dudas', href: '/faq' },
]

export default function ProgressBanner({ currentPage }: ProgressBannerProps) {
  const currentIndex = FLOW_STEPS.findIndex(s => s.id === currentPage)

  return (
    <div className="bg-klar-gray-bg border-b border-gray-200 px-6 py-3">
      <div className="max-w-4xl mx-auto flex items-center gap-2 overflow-x-auto">
        {FLOW_STEPS.map((step, i) => {
          const isActive = step.id === currentPage
          const isPast = i < currentIndex

          return (
            <div key={step.id} className="flex items-center gap-2 flex-shrink-0">
              <Link
                href={step.href}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  isActive
                    ? 'bg-klar-orange text-white font-medium'
                    : isPast
                      ? 'text-success font-medium'
                      : 'text-klar-gray-text hover:text-klar-blue'
                }`}
              >
                {isPast && '✓ '}{step.label}
              </Link>
              {i < FLOW_STEPS.length - 1 && (
                <span className="text-gray-300 text-xs">→</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
