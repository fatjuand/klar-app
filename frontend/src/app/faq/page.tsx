'use client'

import { useEffect, useState } from 'react'
import { getFaqs, searchFaqs, type Faq } from '@/services/api'
import { SkeletonFaq } from '@/components/Skeleton'
import ExploreMore from '@/components/ExploreMore'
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

export default function FaqPage() {
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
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
    } catch {
      console.error('Error loading FAQs')
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(query: string) {
    setSearchQuery(query)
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

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Preguntas Frecuentes
        </h1>
        <p className="text-klar-gray-text mb-6">
          Respuestas claras. Sin lenguaje burocrático.
        </p>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Buscar... (ej: cuenta bloqueada, foto, Anmeldung)"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setSearchQuery('') }}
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

        {/* FAQ List */}
        {loading ? (
          <SkeletonFaq />
        ) : faqs.length === 0 ? (
          <p className="text-klar-gray-text text-center py-8">
            No se encontraron resultados para &quot;{searchQuery}&quot;
          </p>
        ) : (
          <div className="space-y-3">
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

        <ExploreMore currentPage="/faq" className="mt-8" />
      </div>
    </main>
  )
}

function FaqCard({ faq, isExpanded, onToggle }: { faq: Faq; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="border border-klar-sand/50 rounded-klar overflow-hidden">
      {/* Question */}
      <button
        onClick={onToggle}
        className="w-full text-left p-4 flex items-center justify-between hover:bg-klar-sand/20 transition-colors"
      >
        <p className="font-medium text-klar-blue text-sm pr-4">{faq.question}</p>
        <span className="text-klar-gray-text flex-shrink-0">{isExpanded ? '−' : '+'}</span>
      </button>

      {/* Answer */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-klar-sand/30 pt-3">
          <p className="text-sm text-klar-gray-text leading-relaxed">{faq.answer}</p>

          {/* Tips */}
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

          {/* Common error */}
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
