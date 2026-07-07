/**
 * Legend explaining Anabin status codes (H+, H+/-, H-).
 * Shows on pages where university recognition results appear.
 */
export default function AnabinLegend({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-4 ${className}`}>
      <p className="text-xs font-semibold text-klar-blue mb-2">¿Qué significan los estados?</p>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <span className="bg-success/10 text-success text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">H+</span>
          <p className="text-xs text-klar-gray-text"><strong className="text-klar-blue">Reconocida.</strong> Tu universidad y título son equivalentes a los alemanes. Válido para la Chancenkarte (+4 puntos) y Blue Card.</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="bg-warning/10 text-warning text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">H+/-</span>
          <p className="text-xs text-klar-gray-text"><strong className="text-klar-blue">Parcialmente reconocida.</strong> Algunos programas son válidos, otros requieren evaluación individual por la KMK (= Conferencia de Ministros de Educación). Depende de tu carrera específica.</p>
        </div>
        <div className="flex items-start gap-2">
          <span className="bg-critical/10 text-critical text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">H-</span>
          <p className="text-xs text-klar-gray-text"><strong className="text-klar-blue">No reconocida como universitaria.</strong> Tu institución no es considerada universidad por Alemania. Puede contar como formación técnica/vocacional — requiere evaluación por la ZAB (= Oficina Central de Educación Extranjera).</p>
        </div>
      </div>
      <p className="text-[10px] text-klar-gray-text mt-3 italic">
        Fuente: anabin.kmk.org — Base de datos oficial del gobierno alemán para reconocimiento de títulos extranjeros.
      </p>
    </div>
  )
}
