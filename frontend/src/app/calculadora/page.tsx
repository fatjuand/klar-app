'use client'

import { useState } from 'react'
import Link from 'next/link'

const VISA_TYPES = [
  { id: 'chancenkarte', name: 'Chancenkarte', icon: '🎯', desc: 'Buscar empleo en Alemania' },
  { id: 'bluecard', name: 'Blue Card EU', icon: '💼', desc: 'Ya tienes oferta de trabajo calificado' },
  { id: 'work', name: 'Visa de trabajo', icon: '🔧', desc: 'Contrato de trabajo (no Blue Card)' },
  { id: 'study', name: 'Visa de estudio', icon: '🎓', desc: 'Estudiar en universidad alemana' },
  { id: 'freelance', name: 'Visa freelance', icon: '🧑‍💻', desc: 'Trabajar independiente en Alemania' },
]

const CITIES = [
  { id: 'berlin', name: 'Berlín', rent: 800 },
  { id: 'munich', name: 'Múnich', rent: 1200 },
  { id: 'frankfurt', name: 'Frankfurt', rent: 900 },
  { id: 'hamburg', name: 'Hamburgo', rent: 750 },
  { id: 'cologne', name: 'Colonia', rent: 700 },
  { id: 'dusseldorf', name: 'Düsseldorf', rent: 750 },
  { id: 'stuttgart', name: 'Stuttgart', rent: 850 },
  { id: 'dortmund', name: 'Dortmund', rent: 550 },
  { id: 'essen', name: 'Essen', rent: 500 },
  { id: 'bremen', name: 'Bremen', rent: 600 },
  { id: 'hannover', name: 'Hannover', rent: 650 },
  { id: 'nuremberg', name: 'Núremberg', rent: 700 },
  { id: 'dresden', name: 'Dresden', rent: 500 },
  { id: 'leipzig', name: 'Leipzig', rent: 450 },
  { id: 'bonn', name: 'Bonn', rent: 700 },
  { id: 'mannheim', name: 'Mannheim', rent: 650 },
  { id: 'karlsruhe', name: 'Karlsruhe', rent: 650 },
  { id: 'freiburg', name: 'Friburgo', rent: 750 },
  { id: 'augsburg', name: 'Augsburgo', rent: 700 },
  { id: 'wiesbaden', name: 'Wiesbaden', rent: 800 },
  { id: 'aachen', name: 'Aquisgrán (Aachen)', rent: 550 },
  { id: 'kiel', name: 'Kiel', rent: 550 },
  { id: 'rostock', name: 'Rostock', rent: 450 },
  { id: 'potsdam', name: 'Potsdam', rent: 650 },
  { id: 'wolfsburg', name: 'Wolfsburgo', rent: 550 },
  { id: 'heidelberg', name: 'Heidelberg', rent: 700 },
  { id: 'regensburg', name: 'Regensburgo', rent: 650 },
  { id: 'mainz', name: 'Maguncia (Mainz)', rent: 700 },
  { id: 'saarbrucken', name: 'Sarrebruck', rent: 500 },
  { id: 'erfurt', name: 'Erfurt', rent: 450 },
]

const COUNTRIES = [
  { id: 'CO', name: 'Colombia', flight: 800, currency: 'COP', symbol: '$', rate: 4200 },
  { id: 'MX', name: 'México', flight: 900, currency: 'MXN', symbol: '$', rate: 19 },
  { id: 'PE', name: 'Perú', flight: 850, currency: 'PEN', symbol: 'S/', rate: 4.1 },
  { id: 'AR', name: 'Argentina', flight: 950, currency: 'ARS', symbol: '$', rate: 950 },
  { id: 'CL', name: 'Chile', flight: 900, currency: 'CLP', symbol: '$', rate: 1020 },
  { id: 'BR', name: 'Brasil', flight: 750, currency: 'BRL', symbol: 'R$', rate: 5.8 },
  { id: 'EC', name: 'Ecuador', flight: 850, currency: 'USD', symbol: '$', rate: 1.1 },
  { id: 'VE', name: 'Venezuela', flight: 900, currency: 'USD', symbol: '$', rate: 1.1 },
  { id: 'BO', name: 'Bolivia', flight: 900, currency: 'BOB', symbol: 'Bs', rate: 7.6 },
  { id: 'UY', name: 'Uruguay', flight: 950, currency: 'UYU', symbol: '$', rate: 43 },
  { id: 'PY', name: 'Paraguay', flight: 950, currency: 'PYG', symbol: '₲', rate: 8100 },
  { id: 'CR', name: 'Costa Rica', flight: 850, currency: 'CRC', symbol: '₡', rate: 570 },
  { id: 'PA', name: 'Panamá', flight: 800, currency: 'USD', symbol: '$', rate: 1.1 },
  { id: 'DO', name: 'República Dominicana', flight: 750, currency: 'DOP', symbol: '$', rate: 65 },
  { id: 'GT', name: 'Guatemala', flight: 900, currency: 'GTQ', symbol: 'Q', rate: 8.5 },
  { id: 'HN', name: 'Honduras', flight: 900, currency: 'HNL', symbol: 'L', rate: 27 },
  { id: 'SV', name: 'El Salvador', flight: 900, currency: 'USD', symbol: '$', rate: 1.1 },
  { id: 'CU', name: 'Cuba', flight: 800, currency: 'USD', symbol: '$', rate: 1.1 },
  { id: 'ES', name: 'España', flight: 150, currency: 'EUR', symbol: '€', rate: 1 },
  { id: 'OTHER', name: 'Otro país', flight: 900, currency: 'USD', symbol: '$', rate: 1.1 },
]

interface CalcItem {
  id: string
  name: string
  amount: number
  note: string
  source: string
  sourceUrl: string
  editable: boolean
  lastVerified: string
}

export default function CalculadoraPage() {
  const [visaType, setVisaType] = useState('chancenkarte')
  const [duration, setDuration] = useState<number>(6)
  const [country, setCountry] = useState('CO')
  const [city, setCity] = useState('berlin')
  const [numTranslations, setNumTranslations] = useState(3)
  const [hasInsurance, setHasInsurance] = useState(false)
  const [result, setResult] = useState<CalcItem[] | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  const calculate = () => {
    const selectedCity = CITIES.find(c => c.id === city)!
    const selectedCountry = COUNTRIES.find(c => c.id === country)!
    const rent = selectedCity.rent
    const flight = selectedCountry.flight
    const translations = numTranslations * 80
    const apostilles = numTranslations * 50
    const insurance = hasInsurance ? 0 : 120

    const items: CalcItem[] = []

    // Blocked account — depends on visa type
    if (visaType === 'chancenkarte' || visaType === 'study') {
      const blocked = 992 * duration
      items.push({
        id: 'blocked',
        name: `Cuenta bloqueada (${duration} meses)`,
        amount: blocked,
        note: `€992/mes × ${duration} meses. Se libera mensualmente al llegar.`,
        source: 'Make it in Germany (gobierno alemán)',
        sourceUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/chance-card',
        editable: false,
        lastVerified: '2026-07-06',
      })
    }

    // Freelance — proof of income
    if (visaType === 'freelance') {
      items.push({
        id: 'proof_income',
        name: 'Demostración de ingresos (ahorro recomendado)',
        amount: 5000,
        note: 'Debes demostrar que puedes mantenerte. Extractos bancarios o contratos con clientes.',
        source: 'Ausländerbehörde — requisito variable por ciudad',
        sourceUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/self-employment',
        editable: true,
        lastVerified: '2026-07-06',
      })
    }

    // Flight
    items.push({
      id: 'flight',
      name: `Vuelo desde ${selectedCountry.name}`,
      amount: flight,
      note: 'Comprar SOLO después de tener visa aprobada',
      source: 'Promedio Skyscanner/Google Flights',
      sourceUrl: 'https://www.skyscanner.com',
      editable: true,
      lastVerified: '2026-07-06',
    })

    // Rent
    items.push({
      id: 'rent',
      name: `Alojamiento en ${selectedCity.name} (1er mes)`,
      amount: rent,
      note: 'Alojamiento temporal — confirmar Wohnungsgeberbestätigung',
      source: 'Promedio Wunderflats / HousingAnywhere',
      sourceUrl: 'https://www.wunderflats.com',
      editable: true,
      lastVerified: '2026-07-06',
    })

    // Translations
    items.push({
      id: 'translations',
      name: `Traducciones juradas (${numTranslations} docs)`,
      amount: translations,
      note: '~€80 por documento (promedio traductores jurados)',
      source: 'Rango de mercado traductores certificados',
      sourceUrl: 'https://www.proz.com',
      editable: true,
      lastVerified: '2026-07-06',
    })

    // Apostilles
    items.push({
      id: 'apostilles',
      name: `Apostillas (${numTranslations} docs)`,
      amount: apostilles,
      note: '~€50 por documento',
      source: selectedCountry.id === 'CO' ? 'Cancillería Colombia' : 'Cancillería / SRE',
      sourceUrl: selectedCountry.id === 'CO' ? 'https://www.cancilleria.gov.co/apostilla' : 'https://www.gob.mx/sre',
      editable: true,
      lastVerified: '2026-07-06',
    })

    // Visa fee
    const visaFee = visaType === 'study' ? 75 : visaType === 'bluecard' ? 75 : 75
    items.push({
      id: 'visa_fee',
      name: 'Tasa de visa (embajada)',
      amount: visaFee,
      note: 'Se paga el día de la cita — generalmente en efectivo',
      source: 'Embajada Alemana',
      sourceUrl: selectedCountry.id === 'CO' ? 'https://bogota.diplo.de' : 'https://mexiko.diplo.de',
      editable: false,
      lastVerified: '2026-07-06',
    })

    // Insurance
    if (!hasInsurance) {
      items.push({
        id: 'insurance',
        name: 'Seguro médico de viaje',
        amount: insurance,
        note: 'Cobertura mínima €30.000 / USD 60.000',
        source: 'DR-Walter / MAWISTA / Assist Card',
        sourceUrl: 'https://www.dr-walter.com',
        editable: true,
        lastVerified: '2026-07-06',
      })
    }

    // Study — semester fee
    if (visaType === 'study') {
      items.push({
        id: 'semester_fee',
        name: 'Matrícula semestral (Semesterbeitrag)',
        amount: 350,
        note: 'La mayoría de universidades públicas no cobran matrícula, solo Semesterbeitrag (€150-400)',
        source: 'DAAD / Universidades públicas alemanas',
        sourceUrl: 'https://www.daad.de/en/study-and-research-in-germany/plan-your-studies/costs-of-education/',
        editable: true,
        lastVerified: '2026-07-06',
      })
    }

    // Emergency reserve
    items.push({
      id: 'emergency',
      name: 'Reserva de emergencia',
      amount: 500,
      note: 'Efectivo + tarjeta para primeros días (cuenta bloqueada tarda en liberar)',
      source: 'Recomendación práctica',
      sourceUrl: '',
      editable: true,
      lastVerified: '2026-07-06',
    })

    setResult(items)
  }

  const updateAmount = (id: string, newAmount: number) => {
    if (!result) return
    setResult(result.map(item => item.id === id ? { ...item, amount: newAmount } : item))
    setEditingId(null)
  }

  const total = result?.reduce((sum, item) => sum + item.amount, 0) ?? 0
  const selectedCountry = COUNTRIES.find(c => c.id === country)!
  const localTotal = Math.round(total * selectedCountry.rate)
  const localSymbol = selectedCountry.symbol
  const localCurrency = selectedCountry.currency
  const blockedItem = result?.find(i => i.id === 'blocked')

  // Duration options per visa type
  const getDurationOptions = () => {
    switch (visaType) {
      case 'chancenkarte': return [6, 12]
      case 'study': return [12, 24]
      case 'freelance': return [12, 24, 36]
      default: return []
    }
  }
  const durationOptions = getDurationOptions()
  const needsDuration = durationOptions.length > 0

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/finance" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Plan financiero
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Calculadora de gastos
        </h1>
        <p className="text-klar-gray-text mb-8">
          Calcula exactamente cuánto dinero necesitas según tu tipo de visa, país y ciudad. Cada dato tiene fuente verificable.
        </p>

        {/* Form */}
        <div className="space-y-6 mb-8">
          {/* Visa Type */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿Qué tipo de visa buscas?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VISA_TYPES.map(v => (
                <button
                  key={v.id}
                  onClick={() => { setVisaType(v.id); setResult(null) }}
                  className={`p-3 rounded-klar border text-left transition-colors ${
                    visaType === v.id
                      ? 'border-klar-orange bg-klar-orange/5'
                      : 'border-klar-sand/50 hover:border-klar-sand'
                  }`}
                >
                  <p className="font-medium text-sm text-klar-blue">{v.icon} {v.name}</p>
                  <p className="text-xs text-klar-gray-text">{v.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Duration — only for visas that need blocked account */}
          {needsDuration && (
            <div>
              <label className="block text-sm font-medium text-klar-blue mb-2">
                ¿Cuánto tiempo?
              </label>
              <div className={`grid gap-3 ${durationOptions.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {durationOptions.map(d => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`p-3 rounded-klar border text-center transition-colors ${
                      duration === d
                        ? 'border-klar-orange bg-klar-orange/5 text-klar-blue font-medium'
                        : 'border-klar-sand/50 text-klar-gray-text hover:border-klar-sand'
                    }`}
                  >
                    <p className="font-semibold text-sm">{d} meses</p>
                    {(visaType === 'chancenkarte' || visaType === 'study') && (
                      <p className="text-xs mt-0.5">€{(992 * d).toLocaleString()} bloq.</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Blue Card / Work visa info */}
          {(visaType === 'bluecard' || visaType === 'work') && (
            <div className="bg-klar-gray-bg border border-klar-sand/30 rounded-klar p-3">
              <p className="text-xs text-klar-gray-text">
                {visaType === 'bluecard'
                  ? '💡 La Blue Card EU no requiere cuenta bloqueada. Tu contrato de trabajo demuestra que puedes mantenerte. Salario mínimo requerido: €45.300/año (2026).'
                  : '💡 La visa de trabajo no requiere cuenta bloqueada. Tu contrato es suficiente como prueba de manutención.'}
              </p>
            </div>
          )}

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿Desde qué país viajas?
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange"
            >
              {COUNTRIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿A qué ciudad llegas?
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange"
            >
              {CITIES.map(c => (
                <option key={c.id} value={c.id}>{c.name} (~€{c.rent}/mes)</option>
              ))}
            </select>
          </div>

          {/* Translations */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿Cuántos documentos necesitas traducir?
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={8}
                value={numTranslations}
                onChange={(e) => setNumTranslations(Number(e.target.value))}
                className="flex-1 accent-klar-orange"
              />
              <span className="text-sm font-medium text-klar-blue w-16 text-center">{numTranslations} docs</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">
              Típico: diploma, acta de grado, certificados laborales
            </p>
          </div>

          {/* Insurance */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={hasInsurance}
                onChange={(e) => setHasInsurance(e.target.checked)}
                className="w-4 h-4 rounded border-klar-sand accent-klar-orange"
              />
              <span className="text-sm text-klar-blue">Ya tengo seguro médico de viaje</span>
            </label>
          </div>

          {/* Calculate button */}
          <button
            onClick={calculate}
            className="w-full bg-klar-orange text-white font-semibold py-4 rounded-klar hover:bg-orange-600 transition-colors text-lg"
          >
            Calcular mi presupuesto
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="border-t border-klar-sand/30 pt-8">
            {/* Total */}
            <div className="bg-klar-blue rounded-klar p-6 text-white mb-6">
              <p className="text-sm opacity-80 mb-1">Tu presupuesto total — {VISA_TYPES.find(v => v.id === visaType)?.name}</p>
              <p className="text-4xl font-bold">€{total.toLocaleString()}</p>
              {localCurrency !== 'EUR' && (
                <p className="text-xl font-semibold opacity-90 mt-1">
                  ≈ {localSymbol}{localTotal.toLocaleString()} {localCurrency}
                </p>
              )}
              {blockedItem && (
                <p className="text-sm opacity-70 mt-2">
                  De los cuales €{blockedItem.amount.toLocaleString()} se te devuelven mensualmente al llegar
                </p>
              )}
              {localCurrency !== 'EUR' && (
                <p className="text-xs opacity-50 mt-1">
                  Tasa referencia: 1 EUR = {localSymbol}{selectedCountry.rate.toLocaleString()} {localCurrency}
                </p>
              )}
            </div>

            {/* Edit notice */}
            <div className="bg-klar-gray-bg border border-klar-sand/30 rounded-klar p-3 mb-6">
              <p className="text-xs text-klar-gray-text">
                ✏️ Puedes <strong>editar</strong> cualquier monto tocando el precio. Cada dato incluye su fuente para que lo verifiques.
              </p>
            </div>

            {/* Breakdown */}
            <div className="space-y-4 mb-8">
              {result.map((item) => (
                <div key={item.id} className="border border-klar-sand/30 rounded-klar p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-klar-blue">{item.name}</p>
                      <p className="text-xs text-klar-gray-text mt-0.5">{item.note}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {item.editable && editingId === item.id ? (
                        <input
                          type="number"
                          defaultValue={item.amount}
                          autoFocus
                          onBlur={(e) => updateAmount(item.id, Number(e.target.value) || item.amount)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') updateAmount(item.id, Number((e.target as HTMLInputElement).value) || item.amount)
                          }}
                          className="w-24 text-right text-sm font-bold border border-klar-orange rounded px-2 py-1 focus:outline-none"
                        />
                      ) : (
                        <button
                          onClick={() => item.editable && setEditingId(item.id)}
                          className={`text-sm font-bold ${item.editable ? 'text-klar-blue hover:text-klar-orange cursor-pointer' : 'text-klar-blue cursor-default'}`}
                          title={item.editable ? 'Click para editar' : 'Monto fijo (oficial)'}
                        >
                          €{item.amount.toLocaleString()}
                          {item.editable && <span className="text-[10px] ml-1 text-klar-gray-text">✏️</span>}
                        </button>
                      )}
                      {localCurrency !== 'EUR' && (
                        <p className="text-[10px] text-klar-gray-text mt-0.5">
                          {localSymbol}{Math.round(item.amount * selectedCountry.rate).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[10px] text-klar-gray-text">Fuente:</span>
                    {item.sourceUrl ? (
                      <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] text-klar-mint-strong hover:underline">
                        {item.source} ↗
                      </a>
                    ) : (
                      <span className="text-[10px] text-klar-gray-text">{item.source}</span>
                    )}
                    <span className="text-[10px] text-klar-gray-text">· Verificado {item.lastVerified}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Real cost insight */}
            {blockedItem && (
              <div className="bg-klar-gray-bg rounded-klar p-4 mb-6">
                <p className="text-sm text-klar-blue font-medium mb-2">💡 Lo que realmente "gastas":</p>
                <p className="text-xs text-klar-gray-text leading-relaxed">
                  La cuenta bloqueada (€{blockedItem.amount.toLocaleString()}) NO es un gasto — es TU dinero que se libera a €992/mes al llegar.
                  Tu inversión real no recuperable es <strong className="text-klar-blue">€{(total - blockedItem.amount).toLocaleString()}</strong>.
                </p>
              </div>
            )}

            {/* Share */}
            <button
              onClick={() => {
                const visaName = VISA_TYPES.find(v => v.id === visaType)?.name
                const text = `💰 Calculé que necesito €${total.toLocaleString()} para ir a Alemania con ${visaName}. ${blockedItem ? `De eso, €${blockedItem.amount.toLocaleString()} se devuelven. ` : ''}Calcula el tuyo →`
                const url = window.location.origin + '/calculadora'
                if (navigator.share) {
                  navigator.share({ title: 'Klar — Calculadora de gastos', text, url })
                } else {
                  window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank')
                }
              }}
              className="w-full text-center text-sm text-klar-mint-strong font-medium hover:text-success py-2"
            >
              📤 Compartir mi presupuesto
            </button>
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-xs text-klar-gray-text text-center mt-8">
          Precios de referencia verificados en julio 2026. Los montos pueden variar — por eso puedes editarlos.
          <br />La cuenta bloqueada se rige por el monto oficial del gobierno alemán (€992/mes).
        </p>
      </div>
    </main>
  )
}
