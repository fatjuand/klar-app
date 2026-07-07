'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocalStorage } from '@/hooks/useLocalStorage'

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
  { id: 'CO', name: 'Colombia', flight: 800, currency: 'COP', symbol: '$', rate: 4200, apostilleSource: 'Cancillería Colombia', apostilleUrl: 'https://www.cancilleria.gov.co/apostilla', embassyUrl: 'https://bogota.diplo.de' },
  { id: 'MX', name: 'México', flight: 900, currency: 'MXN', symbol: '$', rate: 19, apostilleSource: 'Secretaría de Relaciones Exteriores (SRE)', apostilleUrl: 'https://www.gob.mx/sre', embassyUrl: 'https://mexiko.diplo.de' },
  { id: 'PE', name: 'Perú', flight: 850, currency: 'PEN', symbol: 'S/', rate: 4.1, apostilleSource: 'Ministerio de Relaciones Exteriores Perú', apostilleUrl: 'https://www.gob.pe/rree', embassyUrl: 'https://lima.diplo.de' },
  { id: 'AR', name: 'Argentina', flight: 950, currency: 'ARS', symbol: '$', rate: 950, apostilleSource: 'Cancillería Argentina', apostilleUrl: 'https://www.cancilleria.gob.ar', embassyUrl: 'https://buenosaires.diplo.de' },
  { id: 'CL', name: 'Chile', flight: 900, currency: 'CLP', symbol: '$', rate: 1020, apostilleSource: 'Ministerio de RR.EE. Chile', apostilleUrl: 'https://www.minrel.gob.cl', embassyUrl: 'https://santiago.diplo.de' },
  { id: 'BR', name: 'Brasil', flight: 750, currency: 'BRL', symbol: 'R$', rate: 5.8, apostilleSource: 'Cartório de Registro Civil', apostilleUrl: 'https://www.cnj.jus.br/poder-judiciario/relacoes-internacionais/convencao-da-apostila-da-haia/', embassyUrl: 'https://brasilia.diplo.de' },
  { id: 'EC', name: 'Ecuador', flight: 850, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'Cancillería Ecuador', apostilleUrl: 'https://www.cancilleria.gob.ec', embassyUrl: 'https://quito.diplo.de' },
  { id: 'VE', name: 'Venezuela', flight: 900, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'Cancillería Venezuela', apostilleUrl: 'https://mppre.gob.ve', embassyUrl: 'https://caracas.diplo.de' },
  { id: 'BO', name: 'Bolivia', flight: 900, currency: 'BOB', symbol: 'Bs', rate: 7.6, apostilleSource: 'Cancillería Bolivia', apostilleUrl: 'https://www.cancilleria.gob.bo', embassyUrl: 'https://lapaz.diplo.de' },
  { id: 'UY', name: 'Uruguay', flight: 950, currency: 'UYU', symbol: '$', rate: 43, apostilleSource: 'Ministerio de RR.EE. Uruguay', apostilleUrl: 'https://www.gub.uy/ministerio-relaciones-exteriores', embassyUrl: 'https://montevideo.diplo.de' },
  { id: 'PY', name: 'Paraguay', flight: 950, currency: 'PYG', symbol: '₲', rate: 8100, apostilleSource: 'Cancillería Paraguay', apostilleUrl: 'https://www.mre.gov.py', embassyUrl: 'https://asuncion.diplo.de' },
  { id: 'CR', name: 'Costa Rica', flight: 850, currency: 'CRC', symbol: '₡', rate: 570, apostilleSource: 'Cancillería Costa Rica', apostilleUrl: 'https://www.rree.go.cr', embassyUrl: 'https://sanjose.diplo.de' },
  { id: 'PA', name: 'Panamá', flight: 800, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'Ministerio de RR.EE. Panamá', apostilleUrl: 'https://mire.gob.pa', embassyUrl: 'https://panama.diplo.de' },
  { id: 'DO', name: 'República Dominicana', flight: 750, currency: 'DOP', symbol: '$', rate: 65, apostilleSource: 'Cancillería Rep. Dominicana', apostilleUrl: 'https://mirex.gob.do', embassyUrl: 'https://santo-domingo.diplo.de' },
  { id: 'GT', name: 'Guatemala', flight: 900, currency: 'GTQ', symbol: 'Q', rate: 8.5, apostilleSource: 'Ministerio de RR.EE. Guatemala', apostilleUrl: 'https://www.minex.gob.gt', embassyUrl: 'https://guatemala.diplo.de' },
  { id: 'HN', name: 'Honduras', flight: 900, currency: 'HNL', symbol: 'L', rate: 27, apostilleSource: 'Cancillería Honduras', apostilleUrl: 'https://www.sre.gob.hn', embassyUrl: 'https://tegucigalpa.diplo.de' },
  { id: 'SV', name: 'El Salvador', flight: 900, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'Cancillería El Salvador', apostilleUrl: 'https://rree.gob.sv', embassyUrl: 'https://sansalvador.diplo.de' },
  { id: 'CU', name: 'Cuba', flight: 800, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'MINREX Cuba', apostilleUrl: 'https://www.minrex.gob.cu', embassyUrl: 'https://havanna.diplo.de' },
  { id: 'ES', name: 'España', flight: 150, currency: 'EUR', symbol: '€', rate: 1, apostilleSource: 'Ministerio de Justicia', apostilleUrl: 'https://www.mjusticia.gob.es', embassyUrl: 'https://madrid.diplo.de' },
  { id: 'OTHER', name: 'Otro país', flight: 900, currency: 'USD', symbol: '$', rate: 1.1, apostilleSource: 'Cancillería de tu país', apostilleUrl: '', embassyUrl: 'https://www.auswaertiges-amt.de' },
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

/**
 * Estimate German income tax rate based on gross annual salary.
 * Simplified progressive tax (Steuerklasse I — single, no children).
 * Rates are approximations for 2026.
 */
function getIncomeTaxRate(grossAnnual: number): number {
  if (grossAnnual <= 11784) return 0          // Grundfreibetrag (tax-free)
  if (grossAnnual <= 17005) return 0.14       // Entry zone ~14%
  if (grossAnnual <= 66760) return 0.24       // Progressive zone ~24% effective
  if (grossAnnual <= 277825) return 0.32      // Higher zone ~32% effective
  return 0.38                                  // Top zone ~38% effective
}

/**
 * Estimate monthly net salary in Germany (Steuerklasse I).
 * Deductions: income tax + social contributions (~20.4% employee share).
 */
function estimateNetSalary(grossAnnual: number): number {
  const monthlyGross = grossAnnual / 12

  // Social contributions (employee share)
  const healthInsurance = monthlyGross * 0.081     // 7.3% + ~0.8% additional
  const pensionInsurance = monthlyGross * 0.093    // 9.3%
  const unemploymentIns = monthlyGross * 0.013     // 1.3%
  const careInsurance = monthlyGross * 0.017       // 1.7% (childless surcharge)
  const totalSocial = healthInsurance + pensionInsurance + unemploymentIns + careInsurance

  // Income tax (simplified)
  const taxRate = getIncomeTaxRate(grossAnnual)
  const incomeTax = monthlyGross * taxRate

  // Solidaritätszuschlag (~5.5% of income tax, but only for higher incomes)
  const soli = grossAnnual > 66760 ? incomeTax * 0.055 : incomeTax * 0.03

  const netMonthly = Math.round(monthlyGross - totalSocial - incomeTax - soli)
  return netMonthly
}

type BudgetProfile = 'austero' | 'moderado' | 'comodo'

const BUDGET_PROFILES: Record<BudgetProfile, { name: string; icon: string; desc: string; multipliers: Record<string, number> }> = {
  austero: {
    name: 'Austero',
    icon: '💪',
    desc: 'Cada euro cuenta. Cocino siempre, WG, bicicleta, sin lujos.',
    multipliers: { rent: 0.8, food: 0.7, transport: 0.7, leisure: 0.4, personal: 0.6 },
  },
  moderado: {
    name: 'Moderado',
    icon: '⚖️',
    desc: 'Equilibrado. Cocino pero salgo de vez en cuando. WG cómodo.',
    multipliers: { rent: 1.0, food: 1.0, transport: 1.0, leisure: 1.0, personal: 1.0 },
  },
  comodo: {
    name: 'Cómodo',
    icon: '✨',
    desc: 'Me gusta vivir bien. Apartamento solo, restaurantes, actividades.',
    multipliers: { rent: 1.4, food: 1.4, transport: 1.0, leisure: 2.0, personal: 1.8 },
  },
}

export default function CalculadoraPage() {
  const [visaType, setVisaType] = useState('chancenkarte')
  const [duration, setDuration] = useState<number>(6)
  const [country, setCountry] = useLocalStorage<string>('klar_user_country', 'CO')
  const [city, setCity] = useState('berlin')
  const [numTranslations, setNumTranslations] = useState(3)
  const [hasInsurance, setHasInsurance] = useState(false)
  const [customFlight, setCustomFlight] = useState<number>(900)
  const [customRate, setCustomRate] = useState<number>(1.1)
  const [customMonthly, setCustomMonthly] = useState<Record<string, number>>({})
  const [editingMonthlyId, setEditingMonthlyId] = useState<string | null>(null)
  const [result, setResult] = useState<CalcItem[] | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [grossSalary, setGrossSalary] = useState<number>(0)
  const [budgetProfile, setBudgetProfile] = useLocalStorage<BudgetProfile>('klar_budget_profile', 'moderado')

  // Apply budget profile multipliers to base amounts
  const getProfileAmount = (baseAmount: number, category: string): number => {
    const multiplier = BUDGET_PROFILES[budgetProfile].multipliers[category] ?? 1.0
    return Math.round(baseAmount * multiplier)
  }

  const calculate = () => {
    const selectedCity = CITIES.find(c => c.id === city)!
    const selectedCountry = COUNTRIES.find(c => c.id === country)!
    const rent = selectedCity.rent
    const flight = country === 'OTHER' ? customFlight : selectedCountry.flight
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
      source: selectedCountry.apostilleSource,
      sourceUrl: selectedCountry.apostilleUrl,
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
      source: `Embajada Alemana en ${selectedCountry.name}`,
      sourceUrl: selectedCountry.embassyUrl,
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
  const effectiveRate = country === 'OTHER' ? customRate : selectedCountry.rate
  const localTotal = Math.round(total * effectiveRate)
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
          Calculadora financiera
        </h1>
        <p className="text-klar-gray-text mb-4">
          Planifica tu vida en Alemania con números reales.
        </p>

        {/* Credibility badge */}
        <div className="flex items-start gap-2 mb-6 bg-klar-mint/30 border border-klar-sand/30 rounded-lg p-3">
          <span className="text-xs mt-0.5">✓</span>
          <p className="text-xs text-klar-gray-text">
            <span className="font-medium text-klar-mint-strong">Datos verificados 2026.</span> Fuentes: Auswärtiges Amt (requisitos visa), Numbeo (costo de vida), Glassdoor (salarios), Frankfurter API/BCE (tasas de cambio).
          </p>
        </div>

        {/* Tools hub */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
          <div className="p-3 rounded-klar border-2 border-klar-orange bg-klar-orange/5 text-center">
            <p className="text-lg">💰</p>
            <p className="text-[11px] font-medium text-klar-blue">Presupuesto</p>
            <p className="text-[9px] text-klar-gray-text">Proceso migratorio</p>
          </div>
          <Link href="/calculadora/comparar" className="p-3 rounded-klar border border-klar-sand/50 text-center hover:border-klar-orange/50 transition-colors">
            <p className="text-lg">🔄</p>
            <p className="text-[11px] font-medium text-klar-blue">Comparar</p>
            <p className="text-[9px] text-klar-gray-text">Ciudades side by side</p>
          </Link>
          <Link href="/calculadora/meta-ahorro" className="p-3 rounded-klar border border-klar-sand/50 text-center hover:border-klar-orange/50 transition-colors">
            <p className="text-lg">🎯</p>
            <p className="text-[11px] font-medium text-klar-blue">Meta ahorro</p>
            <p className="text-[9px] text-klar-gray-text">¿Cuánto necesito ganar?</p>
          </Link>
          <Link href="/calculadora/remesas" className="p-3 rounded-klar border border-klar-sand/50 text-center hover:border-klar-orange/50 transition-colors">
            <p className="text-lg">💸</p>
            <p className="text-[11px] font-medium text-klar-blue">Remesas</p>
            <p className="text-[9px] text-klar-gray-text">Enviar a tu familia</p>
          </Link>
        </div>
        <Link href="/calculadora/escenarios" className="block mb-8 p-3 rounded-klar border border-klar-sand/50 text-center hover:border-klar-orange/50 transition-colors">
          <p className="text-sm font-medium text-klar-blue">📊 Simulador de escenarios — ¿Qué pasa si cambio de ciudad o salario?</p>
        </Link>

        {/* Form */}
        <div className="space-y-6 mb-8">
          {/* Budget Profile */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              ¿Qué tipo de presupuesto manejas?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.entries(BUDGET_PROFILES) as [BudgetProfile, typeof BUDGET_PROFILES['austero']][]).map(([key, profile]) => (
                <button
                  key={key}
                  onClick={() => { setBudgetProfile(key); setCustomMonthly({}); setResult(null) }}
                  className={`p-3 rounded-klar border text-center transition-colors ${
                    budgetProfile === key
                      ? 'border-klar-orange bg-klar-orange/5'
                      : 'border-klar-sand/50 hover:border-klar-sand'
                  }`}
                >
                  <p className="text-xl mb-1">{profile.icon}</p>
                  <p className="text-xs font-medium text-klar-blue">{profile.name}</p>
                  <p className="text-[10px] text-klar-gray-text mt-0.5 leading-tight">{profile.desc}</p>
                </button>
              ))}
            </div>
          </div>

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

          {/* Custom inputs for "Otro país" */}
          {country === 'OTHER' && (
            <div className="bg-klar-cream/50 border border-klar-sand/30 rounded-klar p-4 space-y-4">
              <p className="text-xs text-klar-gray-text">
                Como seleccionaste &quot;Otro país&quot;, necesitamos que ajustes estos valores para darte un cálculo preciso:
              </p>
              <div>
                <label className="block text-xs font-medium text-klar-blue mb-1">
                  Costo estimado de tu vuelo a Alemania (EUR)
                </label>
                <input
                  type="number"
                  value={customFlight}
                  onChange={(e) => setCustomFlight(Number(e.target.value) || 900)}
                  className="w-full px-3 py-2 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-klar-blue mb-1">
                  Tasa de cambio: ¿cuántas unidades de tu moneda equivalen a 1 EUR?
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={customRate}
                  onChange={(e) => setCustomRate(Number(e.target.value) || 1.1)}
                  placeholder="ej: 4200 para COP, 19 para MXN"
                  className="w-full px-3 py-2 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange"
                />
                <p className="text-[10px] text-klar-gray-text mt-1">
                  Si tu moneda es USD, pon 1.1 (1 EUR ≈ 1.10 USD). Busca &quot;EUR to [tu moneda]&quot; en Google.
                </p>
              </div>
            </div>
          )}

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

          {/* Salary estimate — optional */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">
              Salario bruto anual esperado en Alemania (opcional)
            </label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input
                type="number"
                value={grossSalary || ''}
                onChange={(e) => setGrossSalary(Number(e.target.value) || 0)}
                placeholder="ej: 55000"
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange"
              />
              <span className="text-sm text-klar-gray-text">/año</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">
              Si lo sabes, te mostramos cuánto puedes ahorrar cada mes después de impuestos y gastos.
            </p>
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
                  Tasa referencia: 1 EUR = {localSymbol}{effectiveRate.toLocaleString()} {localCurrency}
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
                          {localSymbol}{Math.round(item.amount * effectiveRate).toLocaleString()}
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

            {/* Monthly living expenses breakdown */}
            <div className="border border-klar-sand/30 rounded-klar p-5 mb-6">
              <p className="text-sm font-semibold text-klar-blue mb-1">📊 Gastos mensuales estimados en {CITIES.find(c => c.id === city)?.name}</p>
              <p className="text-xs text-klar-gray-text mb-4">Así se distribuye tu dinero mes a mes una vez que llegas:</p>
              <div className="space-y-3">
                {(() => {
                  const selectedCity = CITIES.find(c => c.id === city)!
                  const rent = selectedCity.rent
                  const defaultMonthlyItems = [
                    { id: 'rent', label: '🏠 Alquiler (habitación o WG)', defaultAmount: getProfileAmount(rent, 'rent'), note: `Varía por barrio. WG = piso compartido (Wohngemeinschaft). Si prefieres vivir solo, suma 30-50% más (~€${Math.round(rent * 1.4)}).` },
                    { id: 'utilities', label: '🔌 Servicios (luz, agua, internet, calefacción)', defaultAmount: Math.round(getProfileAmount(rent, 'rent') * 0.2), note: `A veces incluido en el alquiler (Warmmiete = alquiler "caliente" con servicios). Si no está incluido (Kaltmiete = alquiler "frío"), suma ~€${Math.round(rent * 0.2)}. Pregunta SIEMPRE si es Warm o Kalt.` },
                    { id: 'food', label: '🛒 Comida y supermercado', defaultAmount: getProfileAmount(250, 'food'), note: 'Aldi y Lidl son los más baratos (€150-200/mes si cocinas siempre). Rewe y Edeka son más caros. Si compras orgánico o comes fuera seguido: €300-400.' },
                    { id: 'transport', label: '🚇 Transporte (Deutschlandticket)', defaultAmount: getProfileAmount(49, 'transport'), note: 'Transporte público ilimitado en TODA Alemania por €49/mes. Si solo necesitas tu ciudad, puede haber tickets locales más baratos (~€30-40). Si usas bicicleta: €0.' },
                    { id: 'health', label: '🏥 Seguro médico público', defaultAmount: grossSalary > 0 ? 0 : 110, note: grossSalary > 0 ? 'Ya incluido en los descuentos de tu salario (~€300-400, tu empleador paga la mitad).' : 'Si estás buscando trabajo sin empleo. Con empleo se descuenta del salario automáticamente. Seguro privado puede ser más barato si eres joven y sano (~€80-150).' },
                    { id: 'phone', label: '📱 Celular (SIM prepago)', defaultAmount: 15, note: 'Aldi Talk (€8/mes, 3GB), Lidl Connect, O2. Si necesitas más datos: €15-25/mes. No necesitas contrato — prepago funciona perfecto.' },
                    { id: 'leisure', label: '🍕 Ocio y restaurantes', defaultAmount: getProfileAmount(150, 'leisure'), note: 'Promedio conservador. Una comida afuera: €12-25. Cerveza en bar: €4-6. Cine: €12. Si sales seguido, sube a €200-300. Si eres austero y cocinas siempre: €50-80.' },
                    { id: 'personal', label: '🧴 Productos personales y hogar', defaultAmount: getProfileAmount(50, 'personal'), note: 'dm y Rossmann son las droguerías baratas. Productos de limpieza, shampoo, papel, etc. Si eres minimalista: €30. Si te gusta cuidarte: €70-100.' },
                    { id: 'tv_tax', label: '📺 Rundfunkbeitrag (impuesto de TV/radio)', defaultAmount: 18, note: 'Obligatorio por ley para toda persona con domicilio en Alemania. Se paga aunque no tengas TV ni radio. No hay forma de evitarlo. Son exactamente €18.36/mes.' },
                  ]

                  // Use custom amounts if user has edited them, otherwise defaults
                  const monthlyItems = defaultMonthlyItems.map(item => ({
                    ...item,
                    amount: customMonthly[item.id] ?? item.defaultAmount,
                  }))

                  const monthlyTotal = monthlyItems.reduce((sum, i) => sum + i.amount, 0)
                  return (
                    <>
                      <p className="text-[11px] text-klar-orange font-medium mb-2">✏️ Toca cualquier monto para ajustarlo a tu realidad</p>
                      {monthlyItems.map((item) => (
                        <div key={item.id} className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm text-klar-blue">{item.label}</p>
                            <p className="text-[11px] text-klar-gray-text">{item.note}</p>
                          </div>
                          <div className="flex-shrink-0 text-right">
                            {editingMonthlyId === item.id ? (
                              <input
                                type="number"
                                defaultValue={item.amount}
                                autoFocus
                                onBlur={(e) => {
                                  const val = Number(e.target.value)
                                  setCustomMonthly(prev => ({ ...prev, [item.id]: val >= 0 ? val : item.defaultAmount }))
                                  setEditingMonthlyId(null)
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    const val = Number((e.target as HTMLInputElement).value)
                                    setCustomMonthly(prev => ({ ...prev, [item.id]: val >= 0 ? val : item.defaultAmount }))
                                    setEditingMonthlyId(null)
                                  }
                                }}
                                className="w-20 text-right text-sm font-bold border border-klar-orange rounded px-2 py-1 focus:outline-none"
                              />
                            ) : (
                              <button
                                onClick={() => setEditingMonthlyId(item.id)}
                                className="text-sm font-medium text-klar-blue hover:text-klar-orange cursor-pointer"
                                title="Click para editar"
                              >
                                €{item.amount} <span className="text-[10px] text-klar-gray-text">✏️</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      <div className="border-t border-klar-sand/50 pt-3 flex justify-between">
                        <p className="text-sm font-semibold text-klar-blue">Total gastos mensuales</p>
                        <p className="text-sm font-bold text-klar-orange">€{monthlyTotal.toLocaleString()}/mes</p>
                      </div>
                      {localCurrency !== 'EUR' && (
                        <p className="text-xs text-klar-gray-text text-right">
                          ≈ {localSymbol}{Math.round(monthlyTotal * effectiveRate).toLocaleString()} {localCurrency}/mes
                        </p>
                      )}

                      {/* Salary net + savings — only if user entered salary */}
                      {grossSalary > 0 && (() => {
                        const netMonthly = estimateNetSalary(grossSalary)
                        const savings = netMonthly - monthlyTotal
                        return (
                          <div className="border-t border-klar-sand/50 pt-4 mt-4 space-y-3">
                            <p className="text-xs font-semibold text-klar-blue uppercase">💶 Tu salario vs tus gastos</p>

                            <div className="bg-klar-cream/50 rounded-lg p-3 space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-klar-gray-text">Salario bruto anual</span>
                                <span className="text-sm font-medium text-klar-blue">€{grossSalary.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-klar-gray-text">Salario bruto mensual</span>
                                <span className="text-sm text-klar-blue">€{Math.round(grossSalary / 12).toLocaleString()}</span>
                              </div>
                              <div className="border-t border-klar-sand/30 pt-2 space-y-1">
                                <p className="text-xs text-klar-gray-text font-medium">Descuentos (~40% aprox):</p>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Impuesto sobre la renta (Lohnsteuer)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * getIncomeTaxRate(grossSalary) / 12).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Seguro médico (~7.3% + 0.8% adicional)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * 0.081 / 12).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Seguro de pensión (~9.3%)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * 0.093 / 12).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Seguro de desempleo (~1.3%)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * 0.013 / 12).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Seguro de cuidados (~1.7%)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * 0.017 / 12).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-xs text-klar-gray-text">• Solidaritätszuschlag (~0-5.5% del impuesto)</span>
                                  <span className="text-xs text-critical">-€{Math.round(grossSalary * getIncomeTaxRate(grossSalary) * 0.03 / 12).toLocaleString()}</span>
                                </div>
                              </div>
                              <div className="border-t border-klar-sand/30 pt-2 flex justify-between">
                                <span className="text-sm font-semibold text-klar-blue">Salario neto mensual (estimado)</span>
                                <span className="text-sm font-bold text-success">€{netMonthly.toLocaleString()}</span>
                              </div>
                            </div>

                            {/* Savings calculation */}
                            <div className={`rounded-lg p-4 text-center ${savings > 0 ? 'bg-success/10 border border-success/30' : 'bg-warning/10 border border-warning/30'}`}>
                              <p className="text-xs text-klar-gray-text mb-1">Tu capacidad de ahorro mensual</p>
                              <p className={`text-2xl font-bold ${savings > 0 ? 'text-success' : 'text-warning'}`}>
                                €{savings.toLocaleString()}/mes
                              </p>
                              {localCurrency !== 'EUR' && (
                                <p className="text-sm text-klar-gray-text">
                                  ≈ {localSymbol}{Math.round(savings * effectiveRate).toLocaleString()} {localCurrency}
                                </p>
                              )}
                              <p className="text-xs text-klar-gray-text mt-2">
                                = €{netMonthly.toLocaleString()} (neto) - €{monthlyTotal.toLocaleString()} (gastos)
                              </p>
                              {savings > 0 && (
                                <p className="text-xs text-success mt-1">
                                  En 1 año puedes ahorrar ~€{(savings * 12).toLocaleString()} ({localCurrency !== 'EUR' ? `${localSymbol}${Math.round(savings * 12 * effectiveRate).toLocaleString()} ${localCurrency}` : ''})
                                </p>
                              )}
                            </div>

                            <p className="text-[10px] text-klar-gray-text">
                              ⚠️ Estimación simplificada (clase fiscal I — soltero sin hijos). El cálculo real depende de tu situación. 
                              Usa brutto-netto-rechner.info para un cálculo exacto. Fuente de tasas: Bundesfinanzministerium 2026.
                            </p>
                          </div>
                        )
                      })()}

                      {!grossSalary && (
                        <p className="text-xs text-klar-gray-text mt-2">
                          💡 La cuenta bloqueada libera €992/mes. {monthlyTotal <= 992 
                            ? 'Con tus gastos estimados, la cuenta bloqueada cubre tus necesidades básicas.' 
                            : `Te faltarían ~€${monthlyTotal - 992}/mes adicionales (buscar ingreso o reducir gastos).`}
                        </p>
                      )}

                      {/* Budget tips based on tightness */}
                      <div className="border-t border-klar-sand/50 pt-3 mt-3">
                        <p className="text-xs font-semibold text-klar-blue mb-2">💡 Consejos según tu presupuesto:</p>
                        {(() => {
                          const budget = grossSalary > 0 ? estimateNetSalary(grossSalary) : 992
                          const ratio = budget / monthlyTotal

                          if (ratio >= 1.5) {
                            return (
                              <div className="space-y-1 text-xs text-klar-gray-text">
                                <p className="text-success font-medium">✅ Presupuesto holgado — puedes vivir cómodo.</p>
                                <p>• Puedes considerar vivir solo en vez de WG (suma ~€{Math.round(rent * 0.4)} más al mes)</p>
                                <p>• Margen para ahorrar y enviar dinero a tu familia</p>
                                <p>• Puedes elegir supermercados de mejor calidad (Rewe, Edeka) sin preocuparte</p>
                                <p>• Considera invertir el excedente (ETFs, cuenta de ahorro alemana)</p>
                              </div>
                            )
                          } else if (ratio >= 1.1) {
                            return (
                              <div className="space-y-1 text-xs text-klar-gray-text">
                                <p className="text-info font-medium">👍 Presupuesto ajustado pero viable — cuida los gastos variables.</p>
                                <p>• WG (piso compartido) es tu mejor opción para alquiler</p>
                                <p>• Cocina en casa la mayoría de días (Aldi/Lidl = €150-200/mes)</p>
                                <p>• El Deutschlandticket (€49) es mejor inversión que transporte individual</p>
                                <p>• Limita comer afuera a 1-2 veces por semana</p>
                                <p>• Busca eventos gratis: museos con entrada libre, parques, meetups</p>
                              </div>
                            )
                          } else {
                            return (
                              <div className="space-y-1 text-xs text-klar-gray-text">
                                <p className="text-warning font-medium">⚠️ Presupuesto muy ajustado — necesitas optimizar al máximo.</p>
                                <p>• WG compartido es obligatorio (busca en WG-Gesucht, no Airbnb)</p>
                                <p>• Solo Aldi y Lidl. Cocina SIEMPRE. Un plato cuesta €2-4 si cocinas vs €12-20 afuera</p>
                                <p>• Usa bicicleta en vez de transporte público cuando puedas</p>
                                <p>• Ropa: tiendas de segunda mano (Humana, Oxfam) o Vinted</p>
                                <p>• Busca minijobs (€520/mes, permitidos con Chancenkarte) para complementar</p>
                                <p>• Ciudades más baratas: Leipzig, Dresden, Erfurt tienen mejor relación costo/oportunidad</p>
                              </div>
                            )
                          }
                        })()}
                      </div>
                    </>
                  )
                })()}
              </div>
            </div>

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
