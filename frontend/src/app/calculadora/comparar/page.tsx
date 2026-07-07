'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const CITIES_DATA = [
  { id: 'berlin', name: 'Berlín', rent: 800, food: 250, transport: 49, leisure: 150, avgSalaryIT: 60000, avgSalaryEng: 55000, avgSalaryGeneral: 45000, jobMarket: 'Muy alto', vibe: 'Internacional, startups, arte, vida nocturna', climate: '❄️ Frío (inviernos -5°C, veranos 25°C)', latinCommunity: '🟢 Grande (muchos grupos, eventos, restaurantes)', anmeldungWait: '2-4 semanas', auslanderWait: '3-6 meses', english: '🟢 Muy común en trabajo y vida diaria' },
  { id: 'munich', name: 'Múnich', rent: 1200, food: 280, transport: 49, leisure: 180, avgSalaryIT: 72000, avgSalaryEng: 65000, avgSalaryGeneral: 52000, jobMarket: 'Alto', vibe: 'Corporativo, BMW/Siemens, naturaleza, calidad premium', climate: '❄️ Frío con nieve (Alpes cerca, veranos agradables)', latinCommunity: '🟡 Media (existe pero más dispersa)', anmeldungWait: '1-2 semanas', auslanderWait: '2-4 meses', english: '🟡 Común en empresas, menos en la calle' },
  { id: 'frankfurt', name: 'Frankfurt', rent: 900, food: 260, transport: 49, leisure: 160, avgSalaryIT: 65000, avgSalaryEng: 60000, avgSalaryGeneral: 50000, jobMarket: 'Alto', vibe: 'Finanzas, bancos, muy internacional, compacta', climate: '🌤️ Templado (inviernos suaves, veranos cálidos)', latinCommunity: '🟡 Media (comunidad financiera latina)', anmeldungWait: '1-2 semanas', auslanderWait: '2-3 meses', english: '🟢 Muy común (ciudad financiera internacional)' },
  { id: 'hamburg', name: 'Hamburgo', rent: 750, food: 240, transport: 49, leisure: 150, avgSalaryIT: 58000, avgSalaryEng: 52000, avgSalaryGeneral: 44000, jobMarket: 'Medio-Alto', vibe: 'Puerto, medios, publicidad, relajada', climate: '🌧️ Lluvioso y ventoso (cerca del mar del Norte)', latinCommunity: '🟡 Media', anmeldungWait: '1-3 semanas', auslanderWait: '2-4 meses', english: '🟡 Común en empresas internacionales' },
  { id: 'cologne', name: 'Colonia', rent: 700, food: 240, transport: 49, leisure: 140, avgSalaryIT: 55000, avgSalaryEng: 50000, avgSalaryGeneral: 42000, jobMarket: 'Medio', vibe: 'Amigable, carnaval, medios, diversa', climate: '🌤️ Templado (inviernos suaves)', latinCommunity: '🟢 Grande (mucha vida latina, carnaval)', anmeldungWait: '1-2 semanas', auslanderWait: '2-3 meses', english: '🟡 Medio (más alemán que en Berlín)' },
  { id: 'stuttgart', name: 'Stuttgart', rent: 850, food: 250, transport: 49, leisure: 150, avgSalaryIT: 65000, avgSalaryEng: 62000, avgSalaryGeneral: 48000, jobMarket: 'Alto', vibe: 'Automotriz (Mercedes, Porsche), ingeniería', climate: '🌤️ Templado (valle protegido)', latinCommunity: '🟡 Media (ingenieros latinos en automotriz)', anmeldungWait: '1-2 semanas', auslanderWait: '2-3 meses', english: '🟡 Común en empresas, alemán en la calle' },
  { id: 'dusseldorf', name: 'Düsseldorf', rent: 750, food: 245, transport: 49, leisure: 150, avgSalaryIT: 58000, avgSalaryEng: 53000, avgSalaryGeneral: 45000, jobMarket: 'Medio-Alto', vibe: 'Moda, publicidad, japonesa community', climate: '🌤️ Templado (similar a Colonia)', latinCommunity: '🟡 Media', anmeldungWait: '1-2 semanas', auslanderWait: '2-3 meses', english: '🟡 Medio' },
  { id: 'leipzig', name: 'Leipzig', rent: 450, food: 220, transport: 49, leisure: 100, avgSalaryIT: 45000, avgSalaryEng: 42000, avgSalaryGeneral: 36000, jobMarket: 'Medio', vibe: 'Artística, barata, creciendo rápido, "el nuevo Berlín"', climate: '❄️ Frío (inviernos similares a Berlín)', latinCommunity: '🔴 Pequeña (pero creciendo)', anmeldungWait: '1 semana', auslanderWait: '1-2 meses', english: '🔴 Poco común (necesitas alemán)' },
  { id: 'dresden', name: 'Dresden', rent: 500, food: 220, transport: 49, leisure: 100, avgSalaryIT: 47000, avgSalaryEng: 44000, avgSalaryGeneral: 37000, jobMarket: 'Medio', vibe: 'Tech hub emergente, semiconductores, barata', climate: '❄️ Frío (inviernos con nieve)', latinCommunity: '🔴 Pequeña', anmeldungWait: '1 semana', auslanderWait: '1-2 meses', english: '🔴 Poco (ambiente más alemán)' },
  { id: 'nuremberg', name: 'Núremberg', rent: 700, food: 240, transport: 49, leisure: 130, avgSalaryIT: 55000, avgSalaryEng: 52000, avgSalaryGeneral: 43000, jobMarket: 'Medio-Alto', vibe: 'Industria, Siemens, medieval, buena calidad de vida', climate: '🌤️ Templado-frío (Baviera norte)', latinCommunity: '🟡 Media (comunidad en crecimiento)', anmeldungWait: '1-2 semanas', auslanderWait: '2-3 meses', english: '🟡 Medio (Siemens contrata en inglés)' },
]

const CURRENCY_DATA: Record<string, { symbol: string; rate: number; code: string }> = {
  CO: { symbol: '$', rate: 4200, code: 'COP' },
  MX: { symbol: '$', rate: 19, code: 'MXN' },
  PE: { symbol: 'S/', rate: 4.1, code: 'PEN' },
  AR: { symbol: '$', rate: 950, code: 'ARS' },
  CL: { symbol: '$', rate: 1020, code: 'CLP' },
  BR: { symbol: 'R$', rate: 5.8, code: 'BRL' },
}

function estimateNetMonthly(gross: number): number {
  const monthly = gross / 12
  const socialRate = 0.204
  const taxRate = gross <= 11784 ? 0 : gross <= 17005 ? 0.14 : gross <= 66760 ? 0.24 : 0.32
  return Math.round(monthly * (1 - socialRate - taxRate))
}

export default function CompararCiudadesPage() {
  const [city1, setCity1] = useState('berlin')
  const [city2, setCity2] = useState('leipzig')
  const [sector, setSector] = useState<'IT' | 'Eng' | 'General'>('IT')
  const [userCountry] = useLocalStorage<string>('klar_user_country', '')

  const c1 = CITIES_DATA.find(c => c.id === city1)!
  const c2 = CITIES_DATA.find(c => c.id === city2)!

  const getSalary = (city: typeof c1) => {
    if (sector === 'IT') return city.avgSalaryIT
    if (sector === 'Eng') return city.avgSalaryEng
    return city.avgSalaryGeneral
  }

  const getMonthlyTotal = (city: typeof c1) => city.rent + Math.round(city.rent * 0.2) + city.food + city.transport + city.leisure + 50 + 15 + 18
  const getNet = (city: typeof c1) => estimateNetMonthly(getSalary(city))
  const getSavings = (city: typeof c1) => getNet(city) - getMonthlyTotal(city)

  const currency = userCountry ? CURRENCY_DATA[userCountry] : null

  const formatLocal = (eur: number) => {
    if (!currency || currency.code === 'EUR') return ''
    return ` (${currency.symbol}${Math.round(eur * currency.rate).toLocaleString()})`
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/calculadora" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Calculadora
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Comparar Ciudades</h1>
        <p className="text-klar-gray-text mb-4">¿Dónde te conviene más vivir? Compara costo de vida, salarios y capacidad de ahorro.</p>

        {/* Credibility badge */}
        <div className="flex items-start gap-2 mb-8 bg-klar-mint/30 border border-klar-sand/30 rounded-lg p-3">
          <span className="text-xs mt-0.5">✓</span>
          <div className="text-xs text-klar-gray-text">
            <span className="font-medium text-klar-mint-strong">Datos verificados.</span> Fuentes: Numbeo (costo de vida), Glassdoor/StepStone (salarios), Destatis (estadísticas oficiales de Alemania), Bundesagentur für Arbeit (mercado laboral). Actualizado 2026.
          </div>
        </div>

        {/* Sector selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-klar-blue mb-2">Tu sector:</label>
          <div className="flex gap-2">
            {(['IT', 'Eng', 'General'] as const).map(s => (
              <button key={s} onClick={() => setSector(s)}
                className={`px-4 py-2 rounded-klar text-sm ${sector === s ? 'bg-klar-orange text-white' : 'border border-klar-sand/50 text-klar-blue'}`}>
                {s === 'IT' ? '💻 IT/Software' : s === 'Eng' ? '⚙️ Ingeniería' : '📊 General'}
              </button>
            ))}
          </div>
        </div>

        {/* City selectors */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-xs font-medium text-klar-blue mb-1">Ciudad A</label>
            <select value={city1} onChange={(e) => setCity1(e.target.value)}
              className="w-full px-3 py-2 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange">
              {CITIES_DATA.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-klar-blue mb-1">Ciudad B</label>
            <select value={city2} onChange={(e) => setCity2(e.target.value)}
              className="w-full px-3 py-2 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange">
              {CITIES_DATA.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {/* Comparison table */}
        <div className="border border-klar-sand/30 rounded-klar overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-klar-blue text-white text-sm font-medium">
            <div className="p-3">Concepto</div>
            <div className="p-3 text-center">{c1.name}</div>
            <div className="p-3 text-center">{c2.name}</div>
          </div>

          {/* Rows */}
          {[
            { label: '🏠 Alquiler', v1: c1.rent, v2: c2.rent, suffix: '/mes' },
            { label: '🛒 Comida', v1: c1.food, v2: c2.food, suffix: '/mes' },
            { label: '🍕 Ocio', v1: c1.leisure, v2: c2.leisure, suffix: '/mes' },
            { label: '📊 Total mensual', v1: getMonthlyTotal(c1), v2: getMonthlyTotal(c2), suffix: '/mes', bold: true },
            { label: '💼 Salario bruto', v1: getSalary(c1), v2: getSalary(c2), suffix: '/año' },
            { label: '💶 Salario neto', v1: getNet(c1), v2: getNet(c2), suffix: '/mes', bold: true },
            { label: '🏦 Ahorro mensual', v1: getSavings(c1), v2: getSavings(c2), suffix: '/mes', bold: true, highlight: true },
          ].map((row, i) => (
            <div key={i} className={`grid grid-cols-3 text-sm border-t border-klar-sand/20 ${row.bold ? 'font-semibold' : ''}`}>
              <div className="p-3 text-klar-blue">{row.label}</div>
              <div className={`p-3 text-center ${row.highlight ? (row.v1 > row.v2 ? 'text-success bg-success/5' : 'text-klar-gray-text') : 'text-klar-blue'}`}>
                €{row.v1.toLocaleString()}{row.suffix}
              </div>
              <div className={`p-3 text-center ${row.highlight ? (row.v2 > row.v1 ? 'text-success bg-success/5' : 'text-klar-gray-text') : 'text-klar-blue'}`}>
                €{row.v2.toLocaleString()}{row.suffix}
              </div>
            </div>
          ))}

          {/* Vibe row */}
          <div className="grid grid-cols-3 text-xs border-t border-klar-sand/20 bg-klar-cream/30">
            <div className="p-3 text-klar-blue font-medium">✨ Ambiente</div>
            <div className="p-3 text-klar-gray-text">{c1.vibe}</div>
            <div className="p-3 text-klar-gray-text">{c2.vibe}</div>
          </div>

          {/* Extra factors */}
          {[
            { label: '🌡️ Clima', v1: c1.climate, v2: c2.climate },
            { label: '🇨🇴 Comunidad latina', v1: c1.latinCommunity, v2: c2.latinCommunity },
            { label: '🗣️ Inglés suficiente', v1: c1.english, v2: c2.english },
            { label: '📋 Espera Anmeldung', v1: c1.anmeldungWait, v2: c2.anmeldungWait },
            { label: '🏛️ Espera Ausländerbehörde', v1: c1.auslanderWait, v2: c2.auslanderWait },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-3 text-xs border-t border-klar-sand/20">
              <div className="p-3 text-klar-blue font-medium">{row.label}</div>
              <div className="p-3 text-klar-gray-text">{row.v1}</div>
              <div className="p-3 text-klar-gray-text">{row.v2}</div>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div className="mt-6 bg-klar-orange/5 border border-klar-orange/20 rounded-klar p-5">
          <p className="text-sm font-medium text-klar-blue mb-2">📊 Veredicto:</p>
          {getSavings(c1) > getSavings(c2) ? (
            <p className="text-sm text-klar-gray-text">
              En <strong className="text-klar-blue">{c1.name}</strong> ahorras <strong className="text-success">€{(getSavings(c1) - getSavings(c2)).toLocaleString()}/mes más</strong> que en {c2.name}{formatLocal(getSavings(c1) - getSavings(c2))}. 
              Eso es €{((getSavings(c1) - getSavings(c2)) * 12).toLocaleString()} extra al año.
            </p>
          ) : getSavings(c2) > getSavings(c1) ? (
            <p className="text-sm text-klar-gray-text">
              En <strong className="text-klar-blue">{c2.name}</strong> ahorras <strong className="text-success">€{(getSavings(c2) - getSavings(c1)).toLocaleString()}/mes más</strong> que en {c1.name}{formatLocal(getSavings(c2) - getSavings(c1))}. 
              Eso es €{((getSavings(c2) - getSavings(c1)) * 12).toLocaleString()} extra al año.
            </p>
          ) : (
            <p className="text-sm text-klar-gray-text">Ambas ciudades te dan la misma capacidad de ahorro.</p>
          )}
        </div>
      </div>
    </main>
  )
}
