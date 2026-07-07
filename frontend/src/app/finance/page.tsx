'use client'

import { useEffect, useState } from 'react'
import { getFinancePlan, type FinancePlan } from '@/services/api'
import { SkeletonFinance } from '@/components/Skeleton'
import MotivationCard from '@/components/MotivationCard'
import ExploreMore from '@/components/ExploreMore'
import Price from '@/components/Price'
import Link from 'next/link'

export default function FinancePage() {
  const [plan, setPlan] = useState<FinancePlan | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPlan() {
      try {
        const data = await getFinancePlan('chancenkarte')
        setPlan(data)
      } catch {
        console.error('Error loading finance plan')
      } finally {
        setLoading(false)
      }
    }
    loadPlan()
  }, [])

  if (loading || !plan) {
    if (!loading && !plan) {
      return (
        <main className="min-h-screen px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-klar-gray-text">No se pudo cargar el plan financiero. Recarga la página.</p>
          </div>
        </main>
      )
    }
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="h-4 w-16 bg-klar-sand/50 rounded animate-pulse mb-6" />
          <div className="h-8 w-72 bg-klar-sand/50 rounded animate-pulse mb-2" />
          <div className="h-4 w-80 bg-klar-sand/50 rounded animate-pulse mb-8" />
          <SkeletonFinance />
        </div>
      </main>
    )
  }

  const mandatoryItems = plan.items.filter(i => i.is_mandatory)
  const optionalItems = plan.items.filter(i => !i.is_mandatory)
  const mandatoryTotal = mandatoryItems.reduce((sum, i) => sum + i.amount_eur, 0)

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Plan Financiero — Chancenkarte
        </h1>
        <p className="text-klar-gray-text mb-4">
          Cuánto necesitas, cuándo, y cómo no quedarte sin liquidez.
        </p>

        {/* Credibility badge */}
        <div className="flex items-center gap-2 mb-6 text-xs text-klar-mint-strong">
          <span>✓</span>
          <span>Montos basados en requisitos oficiales 2026. Fuentes: Auswärtiges Amt, Expatrio, DAAD.</span>
        </div>

        {/* Total Summary */}
        <div className="bg-klar-blue rounded-klar p-6 text-white mb-8">
          <p className="text-sm opacity-80 mb-1">Inversión total estimada</p>
          <p className="text-3xl font-bold">
            €{plan.total_estimated_min.toLocaleString()} — €{plan.total_estimated_max.toLocaleString()}
          </p>
          <Price amount={plan.total_estimated_max} size="sm" className="mt-1 [&>span]:text-white/70 [&>span:first-child]:hidden" />
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 bg-white/20 rounded-full">
              <div
                className="h-2 bg-klar-orange rounded-full"
                style={{ width: `${(mandatoryTotal / plan.total_estimated_max) * 100}%` }}
              />
            </div>
            <span className="text-xs opacity-80">
              {Math.round((mandatoryTotal / plan.total_estimated_max) * 100)}% obligatorio
            </span>
          </div>
        </div>

        {/* Mandatory Items */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-klar-blue mb-4">
            Gastos obligatorios
          </h2>
          <div className="space-y-3">
            {mandatoryItems.map((item) => (
              <FinanceItemCard key={item.concept} item={item} />
            ))}
          </div>
        </div>

        {/* Optional Items */}
        {optionalItems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-klar-blue mb-4">
              Gastos recomendados
            </h2>
            <div className="space-y-3">
              {optionalItems.map((item) => (
                <FinanceItemCard key={item.concept} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-klar-blue mb-4">
            ¿Cuándo necesitas cada monto?
          </h2>
          <div className="border border-klar-sand/50 rounded-klar overflow-hidden">
            {plan.timeline.map((step, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 p-4 ${
                  i < plan.timeline.length - 1 ? 'border-b border-klar-sand/30' : ''
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-klar-orange mt-2 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-klar-orange uppercase">{step.month}</p>
                  <p className="text-sm text-klar-gray-text mt-0.5">{step.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key warning */}
        <MotivationCard context="finance" className="mb-6" />

        <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-klar">
          <p className="text-sm font-medium text-klar-blue">
            💡 No necesitas todo el dinero de golpe. Cada gasto tiene su momento.
            La cuenta bloqueada es el monto más grande — y ese dinero NO se pierde,
            se libera a €992/mes al llegar a Alemania.
          </p>
        </div>

        {/* CTA Calculator */}
        <div className="mt-6 text-center">
          <a
            href="/calculadora"
            className="inline-block bg-klar-orange text-white font-semibold px-6 py-3 rounded-klar hover:bg-orange-600 transition-colors"
          >
            🧮 Calcular MI presupuesto exacto →
          </a>
          <p className="text-xs text-klar-gray-text mt-2">Personalizado según tu país, ciudad y duración de visa</p>
        </div>

        <ExploreMore currentPage="/finance" className="mt-8" />
      </div>
    </main>
  )
}

function FinanceItemCard({ item }: { item: { concept: string; name: string; amount_eur: number; is_mandatory: boolean; timing_advice: string; tips: string[] } }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-klar-sand/50 rounded-klar p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-sm text-klar-blue">{item.name}</p>
          <p className="text-xs text-klar-gray-text mt-0.5">{item.timing_advice}</p>
        </div>
        <Price amount={item.amount_eur} size="sm" />
      </div>

      {/* Expand for tips */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-xs text-klar-orange mt-2 hover:underline"
      >
        {expanded ? 'Ocultar consejos ▲' : 'Ver consejos ▼'}
      </button>

      {expanded && item.tips.length > 0 && (
        <ul className="mt-2 space-y-1">
          {item.tips.map((tip, i) => (
            <li key={i} className="text-xs text-klar-gray-text">• {tip}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
