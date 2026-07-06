'use client'

import { useState } from 'react'
import Link from 'next/link'

const CITIES = [
  { id: 'dresden', name: 'Dresden', rent: 500 },
  { id: 'berlin', name: 'Berlín', rent: 800 },
  { id: 'munich', name: 'Múnich', rent: 1200 },
  { id: 'frankfurt', name: 'Frankfurt', rent: 900 },
  { id: 'hamburg', name: 'Hamburgo', rent: 750 },
  { id: 'cologne', name: 'Colonia', rent: 700 },
  { id: 'stuttgart', name: 'Stuttgart', rent: 850 },
  { id: 'leipzig', name: 'Leipzig', rent: 450 },
]

const COUNTRIES = [
  { id: 'CO', name: 'Colombia', flight: 800 },
  { id: 'MX', name: 'México', flight: 900 },
  { id: 'PE', name: 'Perú', flight: 850 },
  { id: 'AR', name: 'Argentina', flight: 950 },
  { id: 'CL', name: 'Chile', flight: 900 },
  { id: 'BR', name: 'Brasil', flight: 750 },
  { id: 'OTHER', name: 'Otro país LATAM', flight: 900 },
]

interface CalcResult {
  items: { name: string; amount: number; note: string }[]
  total: number
}

export default function CalculadoraPage() {
  const [duration, setDuration] = useState<6 | 12>(6)
  const [country, setCountry] = useState('CO')
  const [city, setCity] = useState('dresden')
  const [numTranslations, setNumTranslations] = useState(3)
  const [hasInsurance, setHasInsurance] = useState(false)
  const [result, setResult] = useState<CalcResult | null>(null)

  const calculate = () => {
    const selectedCity = CITIES.find(c => c.id === city)!
    const selectedCountry = COUNTRIES.find(c => c.id === country)!

    const blockedAccount = duration === 6 ? 5952 : 11904
    const monthlyRelease = 992
    const rent = selectedCity.rent
    const flight = selectedCountry.flight
    const translations = numTranslations * 80
    const apostilles = numTranslations * 50
    const insurance = hasInsurance ? 0 : 120
    const visaFee = 75
    const emergency = 500

    const items = [
      { name: `Cuenta bloqueada (${duration} meses)`, amount: blockedAccount, note: `Se libera a €${monthlyRelease}/mes al llegar` },
      { name: `Vuelo desde ${selectedCountry.name}`, amount: flight, note: 'Comprar SOLO después de tener visa aprobada' },
      { name: `Alojamiento temporal en ${selectedCity.name} (1er mes)`, amount: rent, note: 'Airbnb/Wunderflats — confirmar Wohnungsgeberbestätigung' },
      { name: `Traducciones juradas (${numTranslations} docs)`, amount: translations, note: '~€80 por documento' },
      { name: `Apostillas (${numTranslations} docs)`, amount: apostilles, note: '~€50 por documento' },
      { name: 'Tasa de visa (embajada)', amount: visaFee, note: 'Se paga el día de la cita' },
    ]

    if (!hasInsurance) {
      items.push({ name: 'Seguro médico de viaje', amount: insurance, note: 'Cobertura mínima €30.000' })
    }

    items.push({ name: 'Reserva de emergencia', amount: emergency, note: 'Efectivo + tarjeta internacional para primeros días' })

    const total = items.reduce((sum, item) => sum + item.amount, 0)

    setResult({ items, total })
  }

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
          Calcula exactamente cuánto dinero necesitas para TU caso. Sin estimados genéricos.
        </p>

        {/* Form */}
        <div className="space-y-6 mb-8">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿Cuánto tiempo quieres la visa?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDuration(6)}
                className={`p-4 rounded-klar border text-center transition-colors ${
                  duration === 6
                    ? 'border-klar-orange bg-klar-orange/5 text-klar-blue font-medium'
                    : 'border-klar-sand/50 text-klar-gray-text hover:border-klar-sand'
                }`}
              >
                <p className="font-semibold">6 meses</p>
                <p className="text-xs mt-1">€5.952 bloqueados</p>
              </button>
              <button
                onClick={() => setDuration(12)}
                className={`p-4 rounded-klar border text-center transition-colors ${
                  duration === 12
                    ? 'border-klar-orange bg-klar-orange/5 text-klar-blue font-medium'
                    : 'border-klar-sand/50 text-klar-gray-text hover:border-klar-sand'
                }`}
              >
                <p className="font-semibold">12 meses</p>
                <p className="text-xs mt-1">€11.904 bloqueados</p>
              </button>
            </div>
          </div>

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
                <option key={c.id} value={c.id}>{c.name} (~€{c.rent}/mes alojamiento)</option>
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
                className="flex-1"
              />
              <span className="text-sm font-medium text-klar-blue w-16 text-center">{numTranslations} docs</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">
              Típico: diploma, acta, certificados laborales
            </p>
          </div>

          {/* Insurance */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={hasInsurance}
                onChange={(e) => setHasInsurance(e.target.checked)}
                className="w-4 h-4 rounded border-klar-sand"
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
            <div className="bg-klar-blue rounded-klar p-6 text-white mb-6">
              <p className="text-sm opacity-80 mb-1">Tu presupuesto total estimado</p>
              <p className="text-4xl font-bold">€{result.total.toLocaleString()}</p>
              <p className="text-sm opacity-70 mt-2">
                De los cuales €{duration === 6 ? '5.952' : '11.904'} se te devuelven mensualmente al llegar a Alemania
              </p>
            </div>

            {/* Breakdown */}
            <div className="space-y-3 mb-8">
              <p className="text-sm font-semibold text-klar-blue uppercase">Desglose:</p>
              {result.items.map((item, i) => (
                <div key={i} className="flex items-start justify-between gap-3 border-b border-klar-sand/20 pb-3">
                  <div>
                    <p className="text-sm text-klar-blue">{item.name}</p>
                    <p className="text-xs text-klar-gray-text">{item.note}</p>
                  </div>
                  <p className="text-sm font-bold text-klar-blue whitespace-nowrap">€{item.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>

            {/* Context */}
            <div className="bg-klar-gray-bg rounded-klar p-4 mb-6">
              <p className="text-sm text-klar-blue font-medium mb-2">💡 Lo que realmente "gastas":</p>
              <p className="text-xs text-klar-gray-text leading-relaxed">
                La cuenta bloqueada (€{duration === 6 ? '5.952' : '11.904'}) NO es un gasto — es tu dinero que se libera a €992/mes cuando llegas a Alemania. 
                Tu gasto real "perdido" es solo €{(result.total - (duration === 6 ? 5952 : 11904)).toLocaleString()} (visa, vuelo, traducciones, alojamiento).
              </p>
            </div>

            {/* Share */}
            <button
              onClick={() => {
                const text = `💰 Calculé que necesito €${result.total.toLocaleString()} para migrar a Alemania con la Chancenkarte (${duration} meses). Calcula el tuyo gratis →`
                const url = window.location.origin + '/calculadora'
                if (navigator.share) {
                  navigator.share({ title: 'Klar — Calculadora de gastos', text, url })
                } else {
                  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`
                  window.open(whatsappUrl, '_blank')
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
          Estimaciones basadas en precios promedio 2026. Los montos reales pueden variar.
          <br />La cuenta bloqueada se rige por el monto oficial del gobierno alemán (€992/mes).
        </p>
      </div>
    </main>
  )
}
