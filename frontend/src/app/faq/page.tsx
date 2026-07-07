'use client'

import { useEffect, useState } from 'react'
import { getFaqs, searchFaqs, type Faq } from '@/services/api'
import { SkeletonFaq } from '@/components/Skeleton'
import ExploreMore from '@/components/ExploreMore'
import PageHero from '@/components/PageHero'
import Link from 'next/link'

const CATEGORIES = [
  { id: 'all', label: 'Todas', icon: '📋' },
  { id: 'documentos', label: 'Documentos', icon: '📄' },
  { id: 'finanzas', label: 'Finanzas', icon: '💰' },
  { id: 'embajada', label: 'Embajada', icon: '🏛️' },
  { id: 'empleo', label: 'Empleo', icon: '💼' },
  { id: 'idioma', label: 'Idioma', icon: '🗣️' },
  { id: 'vida_diaria', label: 'Vida diaria', icon: '🏠' },
  { id: 'mascotas', label: 'Mascotas', icon: '🐕' },
  { id: 'pareja', label: 'Pareja', icon: '💑' },
]

const STAGES = [
  { id: 'starting', label: 'Apenas empiezo', icon: '🌱', description: 'No sé por dónde arrancar' },
  { id: 'preparing', label: 'Preparando documentos', icon: '📋', description: 'Ya decidí ir, estoy en trámites' },
  { id: 'waiting', label: 'Esperando cita/visa', icon: '⏳', description: 'Documentos listos, esperando respuesta' },
  { id: 'arrived', label: 'Ya llegué a Alemania', icon: '🇩🇪', description: 'Primeros pasos en destino' },
]

// Map FAQ IDs to stages
const STAGE_FAQS: Record<string, string[]> = {
  starting: ['faq_025', 'faq_026', 'faq_037', 'faq_005', 'faq_010', 'faq_027', 'faq_040', 'faq_033', 'faq_028'],
  preparing: ['faq_006', 'faq_031', 'faq_032', 'faq_001', 'faq_004', 'faq_007', 'faq_017', 'faq_038', 'faq_041'],
  waiting: ['faq_003', 'faq_002', 'faq_029', 'faq_030', 'faq_014', 'faq_015', 'faq_042'],
  arrived: ['faq_008', 'faq_034', 'faq_035', 'faq_036', 'faq_009', 'faq_013', 'faq_039'],
}

const POPULAR_SEARCHES = [
  'cuenta bloqueada', 'Chancenkarte', 'puntos', 'cita embajada',
  'apostilla', 'foto', 'seguro médico', 'primer día', 'trabajo',
]

// Highlighted FAQs — most asked
const HIGHLIGHTED_IDS = ['faq_025', 'faq_033', 'faq_003', 'faq_029', 'faq_040']

export default function FaqPage() {
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [allFaqs, setAllFaqs] = useState<Faq[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeStage, setActiveStage] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFaqs()
  }, [activeCategory])

  async function loadFaqs() {
    setLoading(true)
    try {
      const category = activeCategory === 'all' ? undefined : activeCategory
      const data = await getFaqs(category)
      setFaqs(data.faqs)
      if (activeCategory === 'all' && allFaqs.length === 0) {
        setAllFaqs(data.faqs)
      }
    } catch {
      console.error('Error loading FAQs')
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(query: string) {
    setSearchQuery(query)
    setActiveStage(null)
    if (query.length >= 2) {
      try {
        const data = await searchFaqs(query)
        setFaqs(data.results)
      } catch {
        console.error('Error searching FAQs')
      }
    } else if (query.length === 0) {
      loadFaqs()
    }
  }

  function filterByStage(stageId: string) {
    setActiveStage(stageId)
    setActiveCategory('all')
    setSearchQuery('')
    const stageIds = STAGE_FAQS[stageId] || []
    const filtered = allFaqs.filter(f => stageIds.includes(f.id))
    setFaqs(filtered)
  }

  function clearStage() {
    setActiveStage(null)
    loadFaqs()
  }

  const highlightedFaqs = allFaqs.filter(f => HIGHLIGHTED_IDS.includes(f.id))

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <PageHero page="/faq" title="Preguntas Frecuentes" subtitle="40 respuestas claras. Sin lenguaje burocrático. Como preguntarle a un amigo que ya pasó por esto." />

        {/* Highlighted FAQs — top 5 most asked */}
        {!searchQuery && !activeStage && activeCategory === 'all' && highlightedFaqs.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-semibold text-klar-blue uppercase mb-3">⭐ Las más preguntadas</p>
            <div className="grid grid-cols-1 gap-2">
              {highlightedFaqs.slice(0, 5).map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="text-left p-3 bg-klar-mint/50 border border-klar-sand/30 rounded-lg hover:border-klar-orange/50 transition-colors"
                >
                  <p className="text-sm font-medium text-klar-blue">{faq.question}</p>
                  {expandedFaq === faq.id && (
                    <p className="text-xs text-klar-gray-text mt-2 leading-relaxed">{faq.answer}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stage filter — "¿En qué etapa estás?" */}
        {!searchQuery && (
          <div className="mb-6">
            <p className="text-xs font-semibold text-klar-blue uppercase mb-3">🎯 ¿En qué etapa estás?</p>
            <div className="grid grid-cols-2 gap-2">
              {STAGES.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => activeStage === stage.id ? clearStage() : filterByStage(stage.id)}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    activeStage === stage.id
                      ? 'border-klar-orange bg-klar-orange/5'
                      : 'border-klar-sand/30 hover:border-klar-sand'
                  }`}
                >
                  <p className="text-lg mb-0.5">{stage.icon}</p>
                  <p className="text-xs font-medium text-klar-blue">{stage.label}</p>
                  <p className="text-[10px] text-klar-gray-text">{stage.description}</p>
                </button>
              ))}
            </div>
            {activeStage && (
              <button onClick={clearStage} className="text-xs text-klar-orange mt-2 hover:underline">
                ✕ Quitar filtro de etapa
              </button>
            )}
          </div>
        )}

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Buscar... (ej: cuenta bloqueada, foto, Anmeldung)"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm"
          />
        </div>

        {/* Popular search suggestions */}
        {!searchQuery && !activeStage && (
          <div className="flex flex-wrap gap-1.5 mb-6">
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                onClick={() => handleSearch(term)}
                className="px-2.5 py-1 bg-klar-sand/20 text-klar-gray-text text-[11px] rounded-full hover:bg-klar-sand/40 hover:text-klar-blue transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Categories */}
        {!activeStage && (
          <div className="flex flex-wrap gap-2 mb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearchQuery(''); setActiveStage(null) }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-klar-orange text-white'
                    : 'bg-klar-sand/20 text-klar-gray-text hover:bg-klar-sand/40'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* FAQ List */}
        {loading ? (
          <SkeletonFaq />
        ) : faqs.length === 0 ? (
          <div className="text-center py-8 border border-klar-sand/50 rounded-klar">
            <p className="text-klar-gray-text text-sm mb-2">
              No se encontraron resultados para &quot;{searchQuery}&quot;
            </p>
            <p className="text-xs text-klar-gray-text">
              Intenta con otras palabras o <button onClick={() => handleSearch('')} className="text-klar-orange hover:underline">ver todas</button>
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-klar-gray-text">{faqs.length} pregunta{faqs.length !== 1 ? 's' : ''}</p>
            {faqs.map((faq) => (
              <FaqCard
                key={faq.id}
                faq={faq}
                isExpanded={expandedFaq === faq.id}
                onToggle={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        )}

        {/* "No encontré mi pregunta" */}
        <div className="mt-8 bg-klar-gray-bg rounded-klar p-5 text-center">
          <p className="text-sm font-medium text-klar-blue mb-2">¿No encontraste lo que buscas?</p>
          <p className="text-xs text-klar-gray-text mb-3">
            Estamos agregando preguntas constantemente. Si tu duda no está aquí, estas secciones pueden ayudarte:
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Link href="/roadmap" className="text-xs text-klar-orange font-medium hover:underline">
              🗺️ Ver hoja de ruta completa
            </Link>
            <Link href="/checklist" className="text-xs text-klar-orange font-medium hover:underline">
              📋 Ver checklist de documentos
            </Link>
            <Link href="/visa-selector" className="text-xs text-klar-orange font-medium hover:underline">
              🎯 Descubrir mi visa ideal
            </Link>
          </div>
          <div className="mt-4 pt-3 border-t border-klar-sand/30">
            <p className="text-[11px] text-klar-mint-strong font-medium">🚧 Próximamente: Plan Familiar completo — roadmap paralelo para reagrupación, calculadora familiar, y checklist por dependiente.</p>
          </div>
        </div>

        <ExploreMore currentPage="/faq" className="mt-8" />
      </div>
    </main>
  )
}

function FaqCard({ faq, isExpanded, onToggle }: { faq: Faq; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="border border-klar-sand/50 rounded-klar overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left p-4 flex items-center justify-between hover:bg-klar-sand/20 transition-colors"
      >
        <p className="font-medium text-klar-blue text-sm pr-4">{faq.question}</p>
        <span className="text-klar-gray-text flex-shrink-0">{isExpanded ? '−' : '+'}</span>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-klar-sand/30 pt-3">
          <p className="text-sm text-klar-gray-text leading-relaxed">{faq.answer}</p>

          {faq.tips && faq.tips.length > 0 && (
            <div className="mt-4 bg-success/5 border border-success/20 rounded-lg p-3">
              <p className="text-xs font-semibold text-success mb-2">Consejos:</p>
              <ul className="space-y-1">
                {faq.tips.map((tip, i) => (
                  <li key={i} className="text-xs text-klar-gray-text">• {tip}</li>
                ))}
              </ul>
            </div>
          )}

          {faq.common_error && (
            <div className="mt-3 bg-critical/5 border border-critical/20 rounded-lg p-3">
              <p className="text-xs text-critical">
                <span className="font-semibold">Error común:</span> {faq.common_error}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
