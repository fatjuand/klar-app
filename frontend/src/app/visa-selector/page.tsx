'use client'

import { useState } from 'react'
import { evaluateVisa, type VisaQuestionAnswer, type VisaEvaluationResponse } from '@/services/api'
import { useVisaProgress } from '@/hooks/useProgress'
import Price from '@/components/Price'

function evaluateLocally(answers: VisaQuestionAnswer[]): VisaEvaluationResponse {
  const getAnswer = (id: string) => answers.find(a => a.question_id === id)?.answer

  let points = 0
  const reasoning: string[] = []

  const degree = getAnswer('has_degree')
  if (degree === 'university_recognized') { points += 4; reasoning.push('+4 pts: Título reconocido') }
  else if (degree === 'university_unrecognized') { points += 3; reasoning.push('+3 pts: Título (pendiente reconocimiento)') }
  else if (degree === 'vocational') { points += 3; reasoning.push('+3 pts: Formación profesional') }
  else { reasoning.push('+0 pts: Sin formación formal') }

  const exp = getAnswer('years_experience')
  if (exp === '6') { points += 3; reasoning.push('+3 pts: 5+ años experiencia') }
  else if (exp === '3') { points += 2; reasoning.push('+2 pts: 2-5 años experiencia') }
  else { reasoning.push('+0 pts: Menos de 2 años') }

  const german = getAnswer('german_level')
  if (german === 'C1' || german === 'C2') { points += 3; reasoning.push(`+3 pts: Alemán ${german}`) }
  else if (german === 'B1' || german === 'B2') { points += 2; reasoning.push(`+2 pts: Alemán ${german}`) }
  else if (german === 'A1' || german === 'A2') { points += 1; reasoning.push(`+1 pt: Alemán ${german}`) }
  else { reasoning.push('+0 pts: Sin certificado de alemán') }

  const english = getAnswer('english_level')
  if (english === 'B2' || english === 'C1' || english === 'C2') { points += 1; reasoning.push(`+1 pt: Inglés ${english}`) }

  const age = getAnswer('age')
  if (age === '28') { points += 2; reasoning.push('+2 pts: Menor de 35') }
  else if (age === '37') { points += 1; reasoning.push('+1 pt: 35-40 años') }
  else { reasoning.push('+0 pts: Mayor de 40') }

  const prevStay = getAnswer('previous_stay_germany')
  if (prevStay === true) { points += 1; reasoning.push('+1 pt: Estadía previa en Alemania') }

  return {
    primary: {
      visa_type: 'chancenkarte',
      visa_name: 'Chancenkarte (Tarjeta de Oportunidad)',
      score: points,
      min_score_required: 6,
      is_eligible: points >= 6,
      reasoning,
      estimated_processing_weeks: 12,
      estimated_cost_eur: 9000,
    },
    alternatives: [],
    total_points: points,
    country_target: 'DE',
  }
}

// Questions defined inline for now (will come from API later)
const QUESTIONS = [
  {
    id: 'has_degree',
    text: '¿Tienes título universitario o formación profesional?',
    description: 'Selecciona la opción que mejor describe tu situación académica.',
    tip: '💡 ¿No sabes si tu universidad está reconocida? Sube foto de tu diploma o acta de grado y te decimos al instante.',
    tipLink: '/validar-diploma',
    tipLinkText: 'Validar mi título →',
    options: [
      { value: 'university_recognized', label: 'Título universitario reconocido en Alemania' },
      { value: 'university_unrecognized', label: 'Título universitario (no verificado en Anabin)' },
      { value: 'vocational', label: 'Formación profesional / técnica (2+ años)' },
      { value: 'none', label: 'Sin título ni formación formal' },
    ],
  },
  {
    id: 'years_experience',
    text: '¿Cuántos años de experiencia laboral tienes en tu campo?',
    description: 'Experiencia comprobable con certificados o cartas laborales.',
    options: [
      { value: '0', label: 'Menos de 2 años' },
      { value: '3', label: '2 a 5 años' },
      { value: '6', label: 'Más de 5 años' },
    ],
  },
  {
    id: 'german_level',
    text: '¿Qué nivel de alemán tienes certificado?',
    description: 'Nivel con certificado oficial (Goethe, TestDaF, telc).',
    options: [
      { value: 'none', label: 'No tengo certificado' },
      { value: 'A1', label: 'A1 (básico)' },
      { value: 'A2', label: 'A2' },
      { value: 'B1', label: 'B1 (intermedio)' },
      { value: 'B2', label: 'B2' },
      { value: 'C1', label: 'C1 (avanzado)' },
    ],
  },
  {
    id: 'english_level',
    text: '¿Qué nivel de inglés tienes?',
    description: 'Nivel certificado o estimado.',
    options: [
      { value: 'none', label: 'Básico o ninguno' },
      { value: 'B1', label: 'B1 (intermedio)' },
      { value: 'B2', label: 'B2 (intermedio-alto)' },
      { value: 'C1', label: 'C1 (avanzado)' },
    ],
  },
  {
    id: 'age',
    text: '¿Cuántos años tienes?',
    description: 'Tu edad actual.',
    options: [
      { value: '28', label: 'Menor de 35' },
      { value: '37', label: 'Entre 35 y 40' },
      { value: '45', label: 'Mayor de 40' },
    ],
  },
  {
    id: 'has_job_offer',
    text: '¿Tienes oferta de trabajo de una empresa en Alemania?',
    description: 'Contrato o carta de intención firmada.',
    options: [
      { value: true, label: 'Sí, tengo oferta' },
      { value: false, label: 'No, todavía no' },
    ],
  },
  {
    id: 'is_freelance',
    text: '¿Trabajas como freelancer con clientes internacionales?',
    description: 'Tienes clientes o podrías conseguir clientes en Alemania.',
    options: [
      { value: true, label: 'Sí, soy freelancer' },
      { value: false, label: 'No' },
    ],
  },
  {
    id: 'previous_stay_germany',
    text: '¿Has vivido o trabajado antes en Alemania?',
    description: 'Estancia de al menos 6 meses.',
    options: [
      { value: true, label: 'Sí' },
      { value: false, label: 'No' },
    ],
  },
  {
    id: 'family_situation',
    text: '¿Viajas solo o con familia?',
    description: 'Esto nos ayuda a darte información específica sobre tu situación.',
    options: [
      { value: 'solo', label: 'Viajo solo/a' },
      { value: 'partner', label: 'Con mi pareja (sin hijos)' },
      { value: 'family', label: 'Con pareja e hijos' },
      { value: 'later', label: 'Solo yo primero, familia después' },
    ],
  },
]

export default function VisaSelectorPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<VisaQuestionAnswer[]>([])
  const [result, setResult] = useState<VisaEvaluationResponse | null>(null)
  const { saveResult } = useVisaProgress()
  const [loading, setLoading] = useState(false)

  const question = QUESTIONS[currentStep]
  const progress = ((currentStep) / QUESTIONS.length) * 100

  const handleAnswer = async (value: string | number | boolean) => {
    const newAnswers = [
      ...answers.filter(a => a.question_id !== question.id),
      { question_id: question.id, answer: value },
    ]
    setAnswers(newAnswers)

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Last question — evaluate
      setLoading(true)
      try {
        const evaluation = await evaluateVisa(newAnswers)
        setResult(evaluation)
        saveResult(evaluation)
      } catch {
        // Fallback: evaluate locally if backend is down
        const localResult = evaluateLocally(newAnswers)
        setResult(localResult)
        saveResult(localResult)
      } finally {
        setLoading(false)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  // Show result
  if (result) {
    return <ResultView result={result} answers={answers} onRestart={() => { setResult(null); setCurrentStep(0); setAnswers([]) }} />
  }

  // Show loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-klar-gray-text text-lg">Evaluando tu perfil...</p>
      </div>
    )
  }

  // Show question
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <h1 className="text-2xl font-bold text-klar-blue mb-2">
          Encontremos tu visa ideal
        </h1>
        <p className="text-klar-gray-text text-sm mb-6">
          Pregunta {currentStep + 1} de {QUESTIONS.length}
        </p>

        {/* Progress bar */}
        <div className="w-full h-2 bg-klar-sand/50 rounded-full mb-8">
          <div
            className="h-2 bg-klar-orange rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <h2 className="text-xl font-semibold text-klar-blue mb-2">
          {question.text}
        </h2>
        {question.description && (
          <p className="text-klar-gray-text text-sm mb-4">{question.description}</p>
        )}

        {/* Tip with link (e.g., diploma validator) */}
        {question.tip && (
          <div className="bg-klar-gray-bg border border-klar-sand/30 rounded-klar p-3 mb-6">
            <p className="text-xs text-klar-gray-text">{question.tip}</p>
            {question.tipLink && (
              <a href={question.tipLink} target="_blank" className="text-xs text-klar-orange font-medium hover:underline mt-1 inline-block">
                {question.tipLinkText}
              </a>
            )}
          </div>
        )}

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={String(option.value)}
              onClick={() => handleAnswer(option.value)}
              className="w-full text-left p-4 border-2 border-klar-sand/40 rounded-klar hover:border-klar-orange hover:bg-klar-orange/5 transition-all group flex items-center gap-3"
            >
              <span className="w-8 h-8 rounded-full bg-klar-gray-bg border border-klar-sand/50 flex items-center justify-center text-xs font-medium text-klar-blue group-hover:bg-klar-orange group-hover:text-white group-hover:border-klar-orange transition-colors flex-shrink-0">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-sm text-klar-blue group-hover:text-klar-blue font-medium">{option.label}</span>
            </button>
          ))}
        </div>

        {/* Back button */}
        {currentStep > 0 && (
          <button
            onClick={handleBack}
            className="mt-6 text-klar-gray-text hover:text-klar-blue text-sm"
          >
            ← Anterior
          </button>
        )}
      </div>
    </main>
  )
}

function ResultView({ result, answers, onRestart }: { result: VisaEvaluationResponse; answers: VisaQuestionAnswer[]; onRestart: () => void }) {
  const { primary, alternatives, total_points } = result
  const isEligible = primary.is_eligible
  const pointsNeeded = primary.min_score_required - total_points

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-lg mx-auto">

        {/* NOT ELIGIBLE — different UI */}
        {!isEligible && (
          <div className="bg-critical/5 border-2 border-critical/30 rounded-klar p-6 mb-8">
            <p className="text-sm font-medium text-critical mb-2">Aún no cumples los requisitos</p>
            <h2 className="text-2xl font-bold text-klar-blue mb-2">
              Te faltan {pointsNeeded} puntos para la {primary.visa_name}
            </h2>
            <p className="text-klar-gray-text text-sm mb-4">
              Necesitas mínimo {primary.min_score_required} puntos. Tienes {total_points}. Pero no te desanimes — hay formas concretas de sumar puntos.
            </p>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-bold text-critical">
                {total_points} / {primary.min_score_required} puntos
              </span>
            </div>

            {/* Reasoning */}
            <div className="space-y-1 mb-6">
              {primary.reasoning.map((reason, i) => (
                <p key={i} className="text-sm text-klar-gray-text">{reason}</p>
              ))}
            </div>

            {/* Tips to improve */}
            <div className="bg-klar-cream border border-klar-sand/50 rounded-lg p-4">
              <p className="text-sm font-semibold text-klar-blue mb-3">¿Cómo sumar puntos?</p>
              <ul className="space-y-2 text-sm text-klar-gray-text">
                <li>📚 Certificado de alemán A1 → <span className="font-medium text-klar-blue">+1 punto</span> (2-3 meses estudio)</li>
                <li>🇬🇧 Certificado de inglés B2+ → <span className="font-medium text-klar-blue">+1 punto</span></li>
                <li>💼 Más experiencia laboral (2+ años) → <span className="font-medium text-klar-blue">+2 puntos</span></li>
                <li>🎓 Reconocer tu título en Anabin → <span className="font-medium text-klar-blue">+1 punto extra</span></li>
              </ul>
            </div>
          </div>
        )}

        {/* ELIGIBLE — normal recommendation */}
        {isEligible && (
          <div className="border-2 border-klar-orange rounded-klar p-6 mb-8">
            <p className="text-sm font-medium text-klar-orange mb-2">Tu visa recomendada:</p>
            <h2 className="text-2xl font-bold text-klar-blue mb-4">{primary.visa_name}</h2>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-bold text-success">
                {total_points} puntos
              </span>
              <span className="text-klar-gray-text text-sm">
                (mínimo requerido: {primary.min_score_required})
              </span>
              <span className="bg-success/10 text-success text-xs font-medium px-2 py-1 rounded-full">
                ✓ Elegible
              </span>
            </div>

            {/* Reasoning */}
            <div className="space-y-1 mb-6">
              {primary.reasoning.map((reason, i) => (
                <p key={i} className="text-sm text-klar-gray-text">{reason}</p>
              ))}
            </div>

            {/* Estimates */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-klar-gray-text">Procesamiento</p>
                <p className="font-medium">{primary.estimated_processing_weeks} semanas</p>
              </div>
              <div>
                <p className="text-klar-gray-text">Costo estimado (6 meses)</p>
                <p className="font-medium">desde <Price amount={primary.estimated_cost_eur} size="sm" /></p>
              </div>
            </div>
          </div>
        )}

        {/* Alternatives (only show eligible ones) */}
        {alternatives.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-klar-blue mb-4">
              {isEligible ? 'Otras opciones que podrías considerar:' : 'Alternativas si cambias tu situación:'}
            </h3>
            <div className="space-y-3">
              {alternatives.map((alt) => (
                <div key={alt.visa_type} className="border border-klar-sand/50 rounded-klar p-4">
                  <p className="font-medium text-klar-blue">{alt.visa_name}</p>
                  <p className="text-sm text-klar-gray-text mt-1">{alt.reasoning[0]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {isEligible ? (
            <a
              href="/roadmap"
              className="block w-full bg-klar-orange text-white font-semibold px-6 py-4 rounded-lg text-center hover:bg-orange-600 transition-colors"
            >
              Ver mi hoja de ruta completa →
            </a>
          ) : (
            <a
              href="/faq"
              className="block w-full bg-klar-blue text-white font-semibold px-6 py-4 rounded-lg text-center hover:bg-blue-900 transition-colors"
            >
              Explorar preguntas frecuentes →
            </a>
          )}
          <button
            onClick={onRestart}
            className="block w-full text-klar-gray-text hover:text-klar-blue text-sm text-center py-2"
          >
            Volver a empezar
          </button>

          {/* Share result */}
          <button
            onClick={() => {
              const text = isEligible
                ? `🇩🇪 Acabo de descubrir que soy elegible para migrar a Alemania con la ${primary.visa_name} (${total_points}/${primary.min_score_required} puntos). Haz el test gratis →`
                : `🇩🇪 Hice el test de visa para Alemania — me faltan ${primary.min_score_required - total_points} puntos pero ya sé cómo sumarlos. Pruébalo gratis →`
              const url = window.location.origin + '/visa-selector'
              if (navigator.share) {
                navigator.share({ title: 'Klar — Selector de Visa', text, url })
              } else {
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`
                window.open(whatsappUrl, '_blank')
              }
            }}
            className="block w-full text-klar-mint-strong hover:text-success text-sm text-center py-2 font-medium"
          >
            📤 Compartir mi resultado
          </button>

          {/* Official cross-reference */}
          <a
            href="https://www.make-it-in-germany.com/en/visa-residence/quick-check"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center text-xs text-klar-gray-text hover:text-klar-blue py-2 mt-2"
          >
            🏛️ Verificar con la fuente oficial del gobierno alemán (Make it in Germany — Quick Check)
          </a>
        </div>

        {/* Family info section */}
        {answers.find(a => a.question_id === 'family_situation') &&
         answers.find(a => a.question_id === 'family_situation')!.answer !== 'solo' && (
          <div className="mt-6 bg-info/5 border border-info/20 rounded-klar p-5">
            <h3 className="text-sm font-semibold text-klar-blue mb-3">👨‍👩‍👧 Migrar con familia — Lo que necesitas saber</h3>
            <div className="inline-block bg-klar-orange/10 text-klar-orange text-[10px] font-medium px-2 py-0.5 rounded-full mb-3">🚧 Plan Familiar completo — próximamente</div>

            {answers.find(a => a.question_id === 'family_situation')!.answer === 'later' ? (
              <div className="space-y-2 text-sm text-klar-gray-text">
                <p><strong>Reagrupación familiar (Familiennachzug):</strong> Primero migras tú, consigues empleo, y después solicitas que tu familia se una.</p>
                <p className="font-medium text-klar-blue">Requisitos para traer a tu familia:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Permiso de residencia válido (no Chancenkarte — necesitas visa de trabajo)</li>
                  <li>• Vivienda adecuada (m² mínimos según tamaño de familia)</li>
                  <li>• Ingresos suficientes sin ayuda del estado</li>
                  <li>• Seguro médico que cubra a los dependientes</li>
                  <li>• Tu cónyuge necesita certificado de alemán A1</li>
                  <li>• Acta de matrimonio apostillada + traducción jurada</li>
                </ul>
                <p className="text-xs text-klar-mint-strong font-medium mt-2">💡 Tiempo estimado: 3-6 meses después de tener empleo estable en Alemania.</p>
              </div>
            ) : (
              <div className="space-y-2 text-sm text-klar-gray-text">
                <p><strong>Importante:</strong> Con la Chancenkarte NO puedes llevar familia directamente. Tu pareja necesita su propia visa o esperar a la reagrupación.</p>
                <p className="font-medium text-klar-blue">Opciones para tu pareja:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Aplicar a su propia Chancenkarte (si tiene 6+ puntos)</li>
                  <li>• Visa de estudiante (si quiere estudiar en Alemania)</li>
                  <li>• Reagrupación familiar (cuando tú tengas empleo + visa de trabajo)</li>
                </ul>
                {answers.find(a => a.question_id === 'family_situation')!.answer === 'family' && (
                  <div className="mt-2 bg-warning/5 border border-warning/20 rounded-lg p-3">
                    <p className="text-xs text-warning font-medium">⚠️ Con hijos: la reagrupación es más rápida pero necesitas demostrar vivienda adecuada + ingresos + seguro familiar. Planifica 6-9 meses adicionales.</p>
                  </div>
                )}
                <p className="text-xs text-klar-mint-strong font-medium mt-2">💡 Recomendación: Empieza tú solo con Chancenkarte → consigue empleo → solicita reagrupación. Es la ruta más segura.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
