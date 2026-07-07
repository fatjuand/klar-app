'use client'

import { useState } from 'react'
import Link from 'next/link'
import AnabinLegend from '@/components/AnabinLegend'

interface UniversityResult {
  name: string
  city: string
  status: string
  status_label: string
  notes: string
  country_code: string
}

export default function AnabinPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<UniversityResult[]>([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (query.length < 2) return
    setLoading(true)
    setSearched(true)
    setError(null)

    try {
      const res = await fetch(`/api/anabin/search?q=${encodeURIComponent(query)}`)
      if (res.ok) {
        const data = await res.json()
        setResults(data.results)
      } else {
        setError('Error al buscar. Intenta de nuevo.')
      }
    } catch {
      setError('No se pudo conectar. Verifica tu conexión e intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/roadmap" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Roadmap
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          ¿Tu título está reconocido en Alemania?
        </h1>
        <p className="text-klar-gray-text mb-6">
          Busca tu universidad y verifica si está en la base de datos Anabin del gobierno alemán.
        </p>

        {/* Search */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nombre o siglas de tu universidad (ej: UPB, UNAM, UBA)"
            className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm"
          />
          <button
            onClick={handleSearch}
            disabled={query.length < 2 || loading}
            className="bg-klar-orange text-white font-medium px-6 py-3 rounded-klar hover:bg-klar-orange-light disabled:bg-klar-sand disabled:text-klar-gray-text disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '...' : 'Buscar'}
          </button>
        </div>

        <p className="text-xs text-klar-gray-text mb-8">
          Busca por nombre o siglas: &quot;UPB&quot;, &quot;UNAM&quot;, &quot;PUCP&quot;, &quot;UBA&quot;, &quot;Tec de Monterrey&quot;
        </p>

        {/* Legend */}
        <AnabinLegend className="mb-8" />

        {/* Results */}
        {error && (
          <div className="border border-critical/20 bg-critical/5 rounded-klar p-4 mb-4">
            <p className="text-sm text-critical">{error}</p>
          </div>
        )}

        {searched && !loading && !error && (
          <div>
            {results.length === 0 ? (
              <div className="border border-klar-sand/50 rounded-klar p-6 text-center">
                <p className="text-klar-gray-text mb-3">
                  No encontramos &quot;{query}&quot; en nuestra base de datos.
                </p>
                <p className="text-sm text-klar-gray-text">
                  Esto NO significa que no esté reconocida. Puedes verificar directamente en:
                </p>
                <a
                  href="https://anabin.kmk.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-klar-orange font-medium text-sm hover:underline"
                >
                  anabin.kmk.org (sitio oficial) →
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-klar-gray-text">
                  {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}:
                </p>
                {results.map((uni, i) => (
                  <UniversityCard key={i} university={uni} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Explanation */}
        <div className="mt-8 bg-klar-gray-bg rounded-klar p-6">
          <h3 className="font-semibold text-klar-blue mb-3">¿Qué significan los estados?</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded-full flex-shrink-0">H+</span>
              <div>
                <p className="text-sm font-medium text-klar-blue">Reconocida</p>
                <p className="text-xs text-klar-gray-text">Tu título es equivalente a uno alemán. Suma puntos completos para la Chancenkarte.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-warning/10 text-warning text-xs font-bold px-2 py-1 rounded-full flex-shrink-0">H+/-</span>
              <div>
                <p className="text-sm font-medium text-klar-blue">Parcialmente reconocida</p>
                <p className="text-xs text-klar-gray-text">Algunos programas reconocidos, otros no. Necesitas verificar tu programa específico en Anabin o solicitar evaluación a KMK.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-critical/10 text-critical text-xs font-bold px-2 py-1 rounded-full flex-shrink-0">H-</span>
              <div>
                <p className="text-sm font-medium text-klar-blue">No reconocida como universitaria</p>
                <p className="text-xs text-klar-gray-text">La institución no es considerada universitaria por Alemania. Puede contar como formación técnica/vocacional — necesitas evaluación por ZAB.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-klar-gray-text text-center mt-6">
          Información de referencia basada en anabin.kmk.org.
          <br />Verifica siempre en la fuente oficial antes de tomar decisiones.
        </p>

        {/* CTA to diploma validator */}
        <div className="mt-6 text-center">
          <Link href="/validar-diploma" className="text-sm text-klar-orange font-medium hover:underline">
            ¿Tienes foto de tu título? Valídalo con IA →
          </Link>
        </div>
      </div>
    </main>
  )
}

function UniversityCard({ university }: { university: UniversityResult }) {
  const statusColors = {
    'H+': 'border-success/30 bg-success/5',
    'H+/-': 'border-warning/30 bg-warning/5',
    'H-': 'border-critical/30 bg-critical/5',
  }
  const badgeColors = {
    'H+': 'bg-success/10 text-success',
    'H+/-': 'bg-warning/10 text-warning',
    'H-': 'bg-critical/10 text-critical',
  }

  return (
    <div className={`border rounded-klar p-4 ${statusColors[university.status as keyof typeof statusColors] || 'border-klar-sand/50'}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-klar-blue">{university.name}</p>
          <p className="text-xs text-klar-gray-text mt-1">{university.city}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${badgeColors[university.status as keyof typeof badgeColors] || ''}`}>
            {university.status}
          </span>
          <p className="text-xs text-klar-gray-text mt-1">{university.status_label}</p>
        </div>
      </div>
      {university.notes && (
        <p className="text-xs text-klar-gray-text mt-2 italic">💡 {university.notes}</p>
      )}
    </div>
  )
}
