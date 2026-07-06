'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'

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
  const [result, setResult] = useState<ValidationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
          Sube una foto de tu diploma o acta de grado y te decimos si tu universidad está reconocida en Alemania. 
          La IA extrae los datos automáticamente.
        </p>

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
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      // Remove data:image/...;base64, prefix
      const base64 = result.split(',')[1]
      resolve(base64)
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
