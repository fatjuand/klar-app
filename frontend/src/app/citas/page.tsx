'use client'

import { useState, useEffect } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { loadReports, submitReport, type CitaReport } from '@/services/citas'
import ExploreMore from '@/components/ExploreMore'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

const EMBAJADAS = [
  { id: 'bogota', name: 'Bogotá, Colombia', country: '🇨🇴', url: 'https://bogota.diplo.de' },
  { id: 'mexico', name: 'Ciudad de México, México', country: '🇲🇽', url: 'https://mexiko.diplo.de' },
  { id: 'lima', name: 'Lima, Perú', country: '🇵🇪', url: 'https://lima.diplo.de' },
  { id: 'santiago', name: 'Santiago, Chile', country: '🇨🇱', url: 'https://santiago.diplo.de' },
  { id: 'buenos_aires', name: 'Buenos Aires, Argentina', country: '🇦🇷', url: 'https://buenos-aires.diplo.de' },
  { id: 'quito', name: 'Quito, Ecuador', country: '🇪🇨', url: 'https://quito.diplo.de' },
  { id: 'sao_paulo', name: 'São Paulo, Brasil', country: '🇧🇷', url: 'https://brasil.diplo.de' },
  { id: 'madrid', name: 'Madrid, España', country: '🇪🇸', url: 'https://spanien.diplo.de' },
]

export default function CitasPage() {
  const [selectedEmbajada, setSelectedEmbajada] = useLocalStorage<string>('klar_embajada', '')
  const [reports, setReports] = useState<CitaReport[]>([])
  const [newReport, setNewReport] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [reportError, setReportError] = useState<string | null>(null)
  const { user } = useAuth()

  // Load reports when embassy changes
  useEffect(() => {
    if (selectedEmbajada) {
      setLoading(true)
      loadReports(selectedEmbajada).then((data) => {
        setReports(data)
        setLoading(false)
      })
    }
  }, [selectedEmbajada])

  const handleReport = async () => {
    if (!newReport.trim() || !selectedEmbajada) return
    setReportError(null)
    setSubmitting(true)

    const success = await submitReport(selectedEmbajada, newReport.trim())
    if (success) {
      // Reload reports
      const updated = await loadReports(selectedEmbajada)
      setReports(updated)
      setNewReport('')
      setShowForm(false)
    } else {
      setReportError('No se pudo publicar el reporte. Verifica tu conexión o inicia sesión e intenta de nuevo.')
    }
    setSubmitting(false)
  }

  const embajadaInfo = EMBAJADAS.find(e => e.id === selectedEmbajada)

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Inicio
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Alertas de Citas — Embajada
        </h1>
        <p className="text-klar-gray-text mb-6">
          La comunidad reporta cuando hay citas disponibles. Selecciona tu embajada.
        </p>

        {/* Legal disclaimer */}
        <div className="bg-critical/5 border border-critical/20 rounded-klar p-4 mb-6">
          <p className="text-sm font-semibold text-critical mb-2">⚠️ Aviso Legal Importante</p>
          <ul className="text-xs text-klar-gray-text space-y-1.5">
            <li>• <strong>Comprar o vender citas de embajada es ILEGAL.</strong> Constituye un delito en todos los países donde opera la embajada alemana y puede resultar en sanciones penales, multas y la negación permanente de tu visa.</li>
            <li>• Klar <strong>NO intermedia, vende, ofrece ni garantiza citas</strong>. Esta sección es únicamente un tablero informativo donde la comunidad comparte cuándo detectó disponibilidad en los portales OFICIALES de las embajadas.</li>
            <li>• Las citas solo se agendan directamente en los portales oficiales de la embajada alemana correspondiente. <strong>Nunca pagues a terceros por una cita.</strong></li>
            <li>• Si alguien te contacta por esta plataforma o cualquier otro medio ofreciendo citas a cambio de dinero, <strong>repórtalo inmediatamente</strong> a la embajada y a las autoridades locales de tu país.</li>
            <li>• Klar se reserva el derecho de eliminar cualquier contenido que promueva, sugiera o facilite la venta ilegal de citas.</li>
          </ul>
        </div>

        {/* Embajada selector */}
        <div className="mb-6">
          <label htmlFor="embajada" className="block text-sm font-medium text-klar-blue mb-2">
            ¿En qué embajada/consulado necesitas cita?
          </label>
          <select
            id="embajada"
            value={selectedEmbajada}
            onChange={(e) => setSelectedEmbajada(e.target.value)}
            className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar focus:outline-none focus:border-klar-orange text-sm bg-klar-cream"
          >
            <option value="">Selecciona tu embajada</option>
            {EMBAJADAS.map((emb) => (
              <option key={emb.id} value={emb.id}>
                {emb.country} {emb.name}
              </option>
            ))}
          </select>
        </div>

        {/* Embassy info + direct link */}
        {embajadaInfo && (
          <div className="bg-klar-gray-bg rounded-klar p-5 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-klar-blue">{embajadaInfo.country} {embajadaInfo.name}</p>
                <p className="text-xs text-klar-gray-text mt-1">Portal de citas:</p>
              </div>
              <a
                href={embajadaInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-klar-orange text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Ir al portal →
              </a>
            </div>

            {/* Tips for this embassy */}
            <div className="mt-4 border-t border-klar-sand/50 pt-4">
              <p className="text-xs font-semibold text-klar-blue mb-2">Consejos para conseguir cita:</p>
              <ul className="space-y-1 text-xs text-klar-gray-text">
                <li>• Intenta entre 2-5 AM (hora local) — menos tráfico en el portal</li>
                <li>• Ten tus datos listos para copiar y pegar rápido</li>
                <li>• Si el portal se cae, espera 5 min y reintenta</li>
                <li>• Revisa varias veces al día — cancelaciones se liberan random</li>
                <li>• Usa conexión por cable, no WiFi público</li>
              </ul>
            </div>
          </div>
        )}

        {/* Report button */}
        {selectedEmbajada && (
          <div className="mb-6">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full border-2 border-dashed border-klar-orange/30 rounded-klar p-4 text-sm text-klar-orange font-medium hover:bg-klar-orange/5 transition-colors"
              >
                + Reportar disponibilidad de cita
              </button>
            ) : (
              <div className="border border-klar-sand/50 rounded-klar p-4">
                <p className="text-sm font-medium text-klar-blue mb-2">¿Qué viste?</p>
                {!user && (
                  <div className="bg-warning/5 border border-warning/20 rounded-lg p-3 mb-3">
                    <p className="text-xs text-klar-gray-text">
                      💡 <Link href="/auth" className="text-klar-orange font-medium hover:underline">Inicia sesión</Link> para publicar reportes. Tu nombre aparecerá como autor.
                    </p>
                  </div>
                )}
                <textarea
                  value={newReport}
                  onChange={(e) => setNewReport(e.target.value)}
                  placeholder="Ej: 'Vi citas disponibles para julio 15, tipo Chancenkarte, hoy a las 3AM'"
                  className="w-full px-3 py-2 border border-klar-sand/50 rounded-lg text-sm focus:outline-none focus:border-klar-orange resize-none"
                  rows={3}
                />
                {reportError && (
                  <p className="text-xs text-critical mt-2">{reportError}</p>
                )}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={handleReport}
                    disabled={!newReport.trim() || submitting}
                    className="bg-klar-orange text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-klar-orange-light disabled:bg-klar-sand disabled:text-klar-gray-text disabled:cursor-not-allowed transition-colors"
                  >
                    {submitting ? 'Publicando...' : 'Publicar reporte'}
                  </button>
                  <button
                    onClick={() => { setShowForm(false); setReportError(null) }}
                    className="text-sm text-klar-gray-text hover:text-klar-blue px-4 py-2"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reports feed */}
        {selectedEmbajada && (
          <div>
            <h2 className="text-lg font-semibold text-klar-blue mb-4">
              Reportes recientes {embajadaInfo && `— ${embajadaInfo.name}`}
            </h2>

            {reports.length === 0 ? (
              <div className="text-center py-8 border border-klar-sand/50 rounded-klar">
                <p className="text-klar-gray-text text-sm mb-2">
                  {loading ? 'Cargando reportes...' : 'No hay reportes aún para esta embajada.'}
                </p>
                {!loading && (
                  <p className="text-xs text-klar-gray-text">
                    Sé el primero en reportar cuando veas citas disponibles.
                    <br />La comunidad te lo agradecerá. 💛
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {reports.map((report) => (
                  <div key={report.id} className="border border-klar-sand/50 rounded-klar p-4">
                    <p className="text-sm text-klar-blue">{report.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-klar-gray-text">
                        {new Date(report.created_at).toLocaleDateString('es', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="text-xs text-klar-gray-text">• {report.author}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* How it works */}
        <div className="mt-8 bg-info/5 border border-info/20 rounded-klar p-5">
          <p className="text-sm font-semibold text-klar-blue mb-2">¿Cómo funciona?</p>
          <ol className="space-y-2 text-sm text-klar-gray-text">
            <li>1. Selecciona tu embajada</li>
            <li>2. Revisa si alguien reportó citas disponibles recientemente</li>
            <li>3. Ve al portal de la embajada e intenta agendar</li>
            <li>4. Si ves citas disponibles, <strong>reporta aquí</strong> para ayudar a la comunidad</li>
          </ol>
          <p className="text-xs text-klar-gray-text mt-3 italic">
            Próximamente: notificaciones push cuando alguien reporte citas en tu embajada.
          </p>
        </div>

        <ExploreMore currentPage="/citas" className="mt-8" />
      </div>
    </main>
  )
}
