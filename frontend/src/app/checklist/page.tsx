'use client'

import { useEffect, useState } from 'react'
import { getChecklist, type Checklist, type ChecklistItem } from '@/services/api'
import { useChecklistProgress } from '@/hooks/useProgress'
import { SkeletonChecklist } from '@/components/Skeleton'
import Link from 'next/link'

export default function ChecklistPage() {
  const [checklist, setChecklist] = useState<Checklist | null>(null)
  const { checkedItems, toggleItem } = useChecklistProgress()
  const [activeTab, setActiveTab] = useState<'list_a' | 'list_b'>('list_a')
  const [loading, setLoading] = useState(true)
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null)

  useEffect(() => {
    async function loadChecklist() {
      try {
        const data = await getChecklist(8)
        setChecklist(data)
      } catch {
        console.error('Error loading checklist')
      } finally {
        setLoading(false)
      }
    }
    loadChecklist()
  }, [])

  if (loading || !checklist) {
    if (!loading && !checklist) {
      // Data failed to load even from fallback — show error
      return (
        <main className="min-h-screen px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-klar-gray-text">No se pudo cargar la lista de documentos. Recarga la página.</p>
          </div>
        </main>
      )
    }
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="h-4 w-20 bg-klar-sand/50 rounded animate-pulse mb-6" />
          <div className="h-7 w-72 bg-klar-sand/50 rounded animate-pulse mb-6" />
          <div className="h-16 w-full bg-yellow-50 rounded-klar animate-pulse mb-6" />
          <SkeletonChecklist />
        </div>
      </main>
    )
  }

  const listA = checklist.list_a_appointment_portal
  const listB = checklist.list_b_migration_dossier
  const currentItems = activeTab === 'list_a' ? listA.items : listB.items
  const allItems = [...listA.items, ...listB.items]
  const totalChecked = allItems.filter(i => checkedItems.has(i.id)).length
  const totalItems = allItems.length
  const allComplete = totalChecked === totalItems

  const criticalMissing = allItems.filter(
    i => i.is_critical && !checkedItems.has(i.id)
  )

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Link href="/roadmap" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Hoja de ruta
        </Link>

        <h1 className="text-2xl font-bold text-klar-blue mb-2">
          Lista de Documentos — Cita en la Embajada
        </h1>

        {/* Critical Warning Banner */}
        <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-klar mb-6">
          <p className="font-semibold text-klar-blue text-sm">
            ⚠️ {checklist.critical_warning}
          </p>
        </div>

        {/* Progress — sticky */}
        <div className="sticky top-16 z-10 bg-white pb-3 pt-2 -mx-6 px-6 border-b border-klar-sand/20">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-klar-gray-text">{totalChecked} de {totalItems} documentos</span>
            <span className="font-medium text-klar-blue">
              {Math.round((totalChecked / totalItems) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-klar-sand/50 rounded-full">
            <div
              className="h-2 bg-success rounded-full transition-all duration-300"
              style={{ width: `${(totalChecked / totalItems) * 100}%` }}
            />
          </div>
        </div>

        {/* Critical items missing warning */}
        {criticalMissing.length > 0 && !allComplete && (
          <div className="bg-critical/5 border border-critical/20 rounded-klar p-3 mb-6">
            <p className="text-sm font-medium text-critical">
              ⚠️ Te faltan {criticalMissing.length} documentos críticos. Sin estos te devuelven.
            </p>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-klar-sand/50 mb-6">
          <button
            onClick={() => setActiveTab('list_a')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
              activeTab === 'list_a'
                ? 'border-klar-orange text-klar-orange'
                : 'border-transparent text-klar-gray-text hover:text-klar-blue'
            }`}
          >
            📋 Lista A — Portal de Citas
          </button>
          <button
            onClick={() => setActiveTab('list_b')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
              activeTab === 'list_b'
                ? 'border-klar-orange text-klar-orange'
                : 'border-transparent text-klar-gray-text hover:text-klar-blue'
            }`}
          >
            📋 Lista B — Expediente Migratorio
          </button>
        </div>

        {/* Tab subtitle */}
        <p className="text-xs text-klar-gray-text mb-4">
          {activeTab === 'list_a' ? listA.title : listB.title}
        </p>

        {/* Checklist items */}
        <div className="space-y-3">
          {currentItems.map((item) => (
            <ChecklistItemCard
              key={item.id}
              item={item}
              isChecked={checkedItems.has(item.id)}
              onToggle={() => toggleItem(item.id)}
              isExpanded={expandedItemId === item.id}
              onExpandToggle={() => setExpandedItemId(expandedItemId === item.id ? null : item.id)}
            />
          ))}
        </div>

        {/* All complete message */}
        {allComplete && (
          <div className="mt-8 bg-success/10 border border-success/30 rounded-klar p-6 text-center">
            <p className="text-lg font-semibold text-klar-blue">Lista completa.</p>
            <p className="text-sm text-klar-gray-text mt-1">
              Tienes todos los documentos. Ve tranquilo a tu cita.
            </p>
          </div>
        )}

        {/* Footer navigation — always visible */}
        <div className="mt-10 pt-8 border-t border-klar-sand/30">
          <p className="text-sm font-medium text-klar-blue mb-4">¿Qué más necesitas?</p>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/roadmap"
              className="flex items-center gap-2 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
            >
              <span className="text-lg">📋</span>
              <div>
                <p className="text-xs font-medium text-klar-blue">Hoja de ruta</p>
                <p className="text-[10px] text-klar-gray-text">12 pasos completos</p>
              </div>
            </Link>
            <Link
              href="/timeline"
              className="flex items-center gap-2 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
            >
              <span className="text-lg">⏱️</span>
              <div>
                <p className="text-xs font-medium text-klar-blue">Cuenta regresiva</p>
                <p className="text-[10px] text-klar-gray-text">Según tu fecha de cita</p>
              </div>
            </Link>
            <Link
              href="/finance"
              className="flex items-center gap-2 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
            >
              <span className="text-lg">💰</span>
              <div>
                <p className="text-xs font-medium text-klar-blue">Plan financiero</p>
                <p className="text-[10px] text-klar-gray-text">Cuándo gastar qué</p>
              </div>
            </Link>
            <Link
              href="/validar-diploma"
              className="flex items-center gap-2 p-3 bg-white border border-klar-sand/50 rounded-klar hover:border-klar-orange/50 transition-colors"
            >
              <span className="text-lg">🎓</span>
              <div>
                <p className="text-xs font-medium text-klar-blue">Validar título</p>
                <p className="text-[10px] text-klar-gray-text">¿Tu uni está reconocida?</p>
              </div>
            </Link>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full mt-4 text-center text-xs text-klar-gray-text hover:text-klar-orange py-2"
          >
            ↑ Volver arriba
          </button>
        </div>
      </div>
    </main>
  )
}

function ChecklistItemCard({
  item,
  isChecked,
  onToggle,
  isExpanded,
  onExpandToggle,
}: {
  item: ChecklistItem
  isChecked: boolean
  onToggle: () => void
  isExpanded: boolean
  onExpandToggle: () => void
}) {

  return (
    <div
      className={`border rounded-klar transition-all ${
        isChecked
          ? 'border-success/30 bg-success/5'
          : item.is_critical
            ? 'border-critical/30 bg-critical/5'
            : 'border-klar-sand/50'
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Checkbox */}
        <button
          onClick={onToggle}
          className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
            isChecked
              ? 'border-success bg-success text-white'
              : 'border-gray-300 hover:border-klar-orange'
          }`}
        >
          {isChecked && <span className="text-xs">✓</span>}
        </button>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className={`font-medium text-sm ${isChecked ? 'line-through opacity-60' : 'text-klar-blue'}`}>
              {item.title}
            </p>
            {item.is_critical && !isChecked && (
              <span className="bg-critical/10 text-critical text-xs px-2 py-0.5 rounded-full font-medium">
                CRÍTICO
              </span>
            )}
          </div>
          <p className="text-xs text-klar-gray-text mt-1">{item.description}</p>

          {/* Warning */}
          {!isChecked && item.warning && (
            <p className="text-xs text-warning mt-2 font-medium">⚠️ {item.warning}</p>
          )}

          {/* Expand for validation criteria */}
          <button
            onClick={() => onExpandToggle()}
            className="text-xs text-klar-orange mt-2 hover:underline"
          >
            {isExpanded ? 'Ocultar criterios ▲' : '¿Cómo verifico que está correcto? ▼'}
          </button>

          {isExpanded && item.validation_criteria && (
            <div className="mt-3 bg-klar-sand/30 p-3 rounded-lg space-y-3">
              <p className="text-xs font-semibold text-klar-blue mb-2">
                Tu documento debe cumplir TODOS estos criterios:
              </p>
              <ul className="space-y-1">
                {item.validation_criteria.map((criteria, i) => (
                  <li key={i} className="text-xs text-klar-gray-text flex gap-2">
                    <span>☐</span>
                    {criteria}
                  </li>
                ))}
              </ul>

              {/* Format examples */}
              {(item as any).format_example && (
                <>
                  <div className="border-t border-klar-sand/50 pt-3">
                    <p className="text-xs font-semibold text-success mb-1">✅ Así SÍ:</p>
                    <ul className="space-y-0.5">
                      {(item as any).format_example.correct.map((ex: string, i: number) => (
                        <li key={i} className="text-xs text-klar-gray-text">{ex}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-critical mb-1">❌ Así NO:</p>
                    <ul className="space-y-0.5">
                      {(item as any).format_example.incorrect.map((ex: string, i: number) => (
                        <li key={i} className="text-xs text-klar-gray-text">{ex}</li>
                      ))}
                    </ul>
                  </div>
                  {(item as any).format_example.where_to_get && (
                    <div className="bg-info/5 border-l-2 border-info p-2 rounded">
                      <p className="text-xs font-semibold text-klar-blue mb-0.5">📍 Dónde obtenerlo:</p>
                      <p className="text-xs text-klar-gray-text">{(item as any).format_example.where_to_get}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
