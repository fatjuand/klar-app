'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import AnabinLegend from '@/components/AnabinLegend'

interface ValidationResult {
  success: boolean
  error?: string
  extracted?: {
    university_name: string | null
    program: string | null
    graduate_name: string | null
    graduation_date: string | null
    country: string | null
  }
  anabin_results?: Array<{
    name: string
    city: string
    status: string
    status_label: string
    notes: string
  }>
  status_message?: string
}

export default function ValidarDiplomaPage() {
  const [mode, setMode] = useState<'search' | 'photo'>('search')
  const [result, setResult] = useState<ValidationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Search mode state
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Array<{ name: string; city: string; status: string; status_label: string; notes: string }> | null>(null)
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchTotal, setSearchTotal] = useState(0)

  const handleSearch = async () => {
    if (searchQuery.length < 2) return
    setSearchLoading(true)
    setSearchResults(null)
    try {
      const res = await fetch(`/api/anabin/search?q=${encodeURIComponent(searchQuery)}`)
      if (res.ok) {
        const data = await res.json()
        setSearchResults(data.results)
        setSearchTotal(data.total)
      }
    } catch {
      setSearchResults([])
    } finally {
      setSearchLoading(false)
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Preview
    const reader = new FileReader()
    reader.onload = (event) => {
      setPreview(event.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Convert to base64
    const base64 = await fileToBase64(file)

    // Send to API with retry for cold starts
    setLoading(true)
    setResult(null)

    const attemptValidation = async (attempt: number): Promise<Response | null> => {
      try {
        const res = await fetch('/api/validate-diploma', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image_base64: base64 }),
        })
        return res
      } catch {
        if (attempt < 2) {
          // Retry after 5s (cold start recovery)
          await new Promise(resolve => setTimeout(resolve, 5000))
          return attemptValidation(attempt + 1)
        }
        return null
      }
    }

    try {
      const res = await attemptValidation(0)
      if (res && res.ok) {
        const data = await res.json()
        setResult(data)
      } else if (res) {
        const status = res.status
        if (status === 503 || status === 502) {
          setResult({ success: false, error: 'El servidor está iniciando. Espera 30 segundos e intenta de nuevo.' })
        } else if (status === 413) {
          setResult({ success: false, error: 'La imagen es muy grande. Intenta con una foto de menor resolución.' })
        } else {
          setResult({ success: false, error: `Error del servidor (${status}). Intenta de nuevo en unos minutos.` })
        }
      } else {
        setResult({ success: false, error: 'No se pudo conectar con el servidor. Verifica tu conexión a internet e intenta de nuevo.' })
      }
    } catch {
      setResult({ success: false, error: 'Error inesperado. Intenta de nuevo.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/anabin" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Buscador de universidades
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Valida tu título con IA
        </h1>
        <p className="text-klar-gray-text mb-8">
          Verifica si tu universidad está reconocida en Alemania. Dos opciones:
        </p>

        {/* Two routes selector */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <button
            onClick={() => setMode('search')}
            className={`p-4 rounded-klar border text-center transition-colors ${
              mode === 'search'
                ? 'border-klar-orange bg-klar-orange/5'
                : 'border-klar-sand/50 hover:border-klar-sand'
            }`}
          >
            <p className="text-2xl mb-1">🔍</p>
            <p className="text-sm font-medium text-klar-blue">Buscar por nombre</p>
            <p className="text-[11px] text-klar-gray-text">No necesitas foto</p>
          </button>
          <button
            onClick={() => setMode('photo')}
            className={`p-4 rounded-klar border text-center transition-colors ${
              mode === 'photo'
                ? 'border-klar-orange bg-klar-orange/5'
                : 'border-klar-sand/50 hover:border-klar-sand'
            }`}
          >
            <p className="text-2xl mb-1">📄</p>
            <p className="text-sm font-medium text-klar-blue">Subir foto del diploma</p>
            <p className="text-[11px] text-klar-gray-text">La IA extrae los datos</p>
          </button>
        </div>

        {/* MODE: Search by name */}
        {mode === 'search' && (
          <div className="mb-8">
            <div className="border border-klar-sand/50 rounded-klar p-5">
              <label className="block text-sm font-medium text-klar-blue mb-2">
                Escribe el nombre o siglas de tu universidad
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSearch() }}
                  placeholder="ej: UPB, UNAM, Nacional, Andes..."
                  className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm"
                />
                <button
                  onClick={handleSearch}
                  disabled={searchQuery.length < 2 || searchLoading}
                  className="bg-klar-orange text-white font-medium px-6 py-3 rounded-klar hover:bg-klar-orange-light transition-colors disabled:bg-klar-sand disabled:text-klar-gray-text disabled:cursor-not-allowed"
                >
                  {searchLoading ? '...' : 'Buscar'}
                </button>
              </div>
              <p className="text-xs text-klar-gray-text mt-2">
                Funciona con siglas (UPB, UNAM, UBA), nombre parcial (Nacional, Andes) o nombre completo.
              </p>
            </div>

            {/* Search results */}
            {searchResults && (
              <div className="mt-4 space-y-3">
                {searchResults.length === 0 ? (
                  <div className="bg-warning/5 border border-warning/20 rounded-klar p-4">
                    <p className="text-sm text-klar-blue">
                      No encontramos &quot;{searchQuery}&quot; en nuestra base de datos Anabin ({searchTotal} resultados).
                    </p>
                    <p className="text-xs text-klar-gray-text mt-2">
                      Esto NO significa que tu título no sea válido. Puede que necesites una evaluación formal por la KMK (= Conferencia de Ministros de Educación de Alemania). 
                      <a href="https://anabin.kmk.org" target="_blank" rel="noopener noreferrer" className="text-klar-orange hover:underline ml-1">
                        Buscar directamente en anabin.kmk.org ↗
                      </a>
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-klar-gray-text">{searchResults.length} resultado{searchResults.length > 1 ? 's' : ''} encontrado{searchResults.length > 1 ? 's' : ''}:</p>
                    {searchResults.map((uni, i) => (
                      <div key={i} className={`border rounded-klar p-4 ${
                        uni.status === 'H+' ? 'border-success/30 bg-success/5' :
                        uni.status === 'H+/-' ? 'border-warning/30 bg-warning/5' :
                        'border-critical/30 bg-critical/5'
                      }`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-klar-blue">{uni.name}</p>
                            <p className="text-xs text-klar-gray-text">{uni.city}</p>
                          </div>
                          <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                            uni.status === 'H+' ? 'bg-success/10 text-success' :
                            uni.status === 'H+/-' ? 'bg-warning/10 text-warning' :
                            'bg-critical/10 text-critical'
                          }`}>{uni.status}</span>
                        </div>
                        <div className="mt-3 text-sm">
                          {uni.status === 'H+' && (
                            <p className="text-success">✅ <strong>Reconocida.</strong> Tu título de esta universidad es válido para la Chancenkarte (+4 puntos).</p>
                          )}
                          {uni.status === 'H+/-' && (
                            <p className="text-warning">⚠️ <strong>Parcialmente reconocida.</strong> Algunos programas son válidos, otros requieren evaluación adicional por la KMK (= Conferencia de Ministros de Educación).</p>
                          )}
                          {uni.status === 'H-' && (
                            <p className="text-critical">❌ <strong>No reconocida como universitaria.</strong> Puede contar como formación técnica (vocational qualification) — requiere evaluación por la ZAB (= Oficina Central de Educación Extranjera en Alemania, el organismo que evalúa títulos no universitarios).</p>
                          )}
                        </div>
                        {uni.notes && (
                          <p className="text-xs text-klar-gray-text mt-2 italic">{uni.notes}</p>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* MODE: Photo upload */}
        {mode === 'photo' && (
          <>
        {/* Upload area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-klar-sand rounded-klar p-8 text-center cursor-pointer hover:border-klar-mint-strong hover:bg-klar-mint/30 transition-colors mb-6"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview del diploma" className="max-h-48 mx-auto rounded-lg mb-3" />
          ) : (
            <div className="space-y-2">
              <p className="text-4xl">📄</p>
              <p className="text-klar-blue font-medium">Toca aquí para subir foto de tu título</p>
              <p className="text-xs text-klar-gray-text">Diploma, acta de grado o certificado. JPG, PNG. Máximo 10MB.</p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-klar-gray-text animate-pulse text-lg">🔍 Analizando tu diploma...</p>
            <p className="text-xs text-klar-gray-text mt-2">Esto puede tomar 10-30 segundos. No cierres la página.</p>
            <div className="mt-4 w-48 h-1 bg-klar-sand/50 rounded-full mx-auto overflow-hidden">
              <div className="h-1 bg-klar-orange rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="space-y-4">
            {/* Extracted info */}
            {result.extracted?.university_name && (
              <div className="bg-klar-gray-bg rounded-klar p-5">
                <p className="text-xs font-semibold text-klar-blue uppercase mb-3">Información detectada:</p>
                <div className="space-y-2 text-sm">
                  <p><span className="text-klar-gray-text">Universidad:</span> <strong className="text-klar-blue">{result.extracted.university_name}</strong></p>
                  {result.extracted.program && <p><span className="text-klar-gray-text">Programa:</span> <strong className="text-klar-blue">{result.extracted.program}</strong></p>}
                  {result.extracted.country && <p><span className="text-klar-gray-text">País:</span> {result.extracted.country}</p>}
                  {result.extracted.graduation_date && <p><span className="text-klar-gray-text">Fecha de grado:</span> {result.extracted.graduation_date}</p>}
                </div>
              </div>
            )}

            {/* Status message */}
            {result.status_message && (
              <div className={`rounded-klar p-5 border-l-4 ${
                result.status_message.includes('✅') ? 'bg-success/5 border-success' :
                result.status_message.includes('⚠️') ? 'bg-warning/5 border-warning' :
                result.status_message.includes('❌') ? 'bg-critical/5 border-critical' :
                'bg-info/5 border-info'
              }`}>
                <p className="text-sm text-klar-blue leading-relaxed">{result.status_message}</p>
              </div>
            )}

            {/* Anabin matches */}
            {result.anabin_results && result.anabin_results.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Coincidencias en Anabin:</p>
                {result.anabin_results.map((uni, i) => (
                  <div key={i} className="border border-klar-sand/50 rounded-klar p-3 mb-2">
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-medium text-klar-blue">{uni.name}</p>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        uni.status === 'H+' ? 'bg-success/10 text-success' :
                        uni.status === 'H+/-' ? 'bg-warning/10 text-warning' :
                        'bg-critical/10 text-critical'
                      }`}>{uni.status}</span>
                    </div>
                    <p className="text-xs text-klar-gray-text">{uni.city}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {result.error && (
              <div className="bg-critical/5 border border-critical/20 rounded-klar p-4">
                <p className="text-sm text-critical">{result.error}</p>
              </div>
            )}

            {/* Try again */}
            <button
              onClick={() => { setResult(null); setPreview(null); fileInputRef.current?.click() }}
              className="w-full text-center text-sm text-klar-orange font-medium hover:underline py-2"
            >
              Subir otra foto
            </button>
          </div>
        )}

        {/* Close photo mode wrapper */}
        </>
        )}

        {/* Legend */}
        <AnabinLegend className="mt-8 mb-4" />

        {/* Disclaimer */}
        <p className="text-xs text-klar-gray-text text-center mt-8">
          Información de referencia. Verifica siempre en anabin.kmk.org.
          <br />Tu imagen se procesa y no se almacena.
        </p>
      </div>
    </main>
  )
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      // Resize to max 1200px on longest side (enough for OCR, small for upload)
      const MAX_SIZE = 1200
      let { width, height } = img
      if (width > MAX_SIZE || height > MAX_SIZE) {
        if (width > height) {
          height = Math.round((height * MAX_SIZE) / width)
          width = MAX_SIZE
        } else {
          width = Math.round((width * MAX_SIZE) / height)
          height = MAX_SIZE
        }
      }

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0, width, height)

      // Convert to JPEG at 80% quality (much smaller than PNG)
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
      const base64 = dataUrl.split(',')[1]
      resolve(base64)
    }
    img.onerror = reject

    const reader = new FileReader()
    reader.onload = () => {
      img.src = reader.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
