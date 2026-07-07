'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const CITIES = [
  { id: 'berlin', name: 'Berlín', rent: 800 },
  { id: 'munich', name: 'Múnich', rent: 1200 },
  { id: 'frankfurt', name: 'Frankfurt', rent: 900 },
  { id: 'hamburg', name: 'Hamburgo', rent: 750 },
  { id: 'cologne', name: 'Colonia', rent: 700 },
  { id: 'stuttgart', name: 'Stuttgart', rent: 850 },
  { id: 'leipzig', name: 'Leipzig', rent: 450 },
  { id: 'dresden', name: 'Dresden', rent: 500 },
  { id: 'dortmund', name: 'Dortmund', rent: 550 },
]

function estimateNet(gross: number): number {
  const monthly = gross / 12
  const socialRate = 0.204
  const taxRate = gross <= 11784 ? 0 : gross <= 17005 ? 0.14 : gross <= 66760 ? 0.24 : 0.32
  return Math.round(monthly * (1 - socialRate - taxRate))
}

function getExpenses(rent: number): number {
  return rent + Math.round(rent * 0.2) + 250 + 49 + 150 + 50 + 15 + 18
}

export default function EscenariosPage() {
  const [userCountry] = useLocalStorage<string>('klar_user_country', '')
  const [scenarios, setScenarios] = useState([
    { id: 1, name: 'Actual', salary: 50000, city: 'berlin' },
    { id: 2, name: 'Alternativa', salary: 55000, city: 'leipzig' },
  ])

  const addScenario = () => {
    setScenarios([...scenarios, {
      id: Date.now(),
      name: `Escenario ${scenarios.length + 1}`,
      salary: 50000,
      city: 'berlin',
    }])
  }

  const updateScenario = (id: number, field: string, value: string | number) => {
    setScenarios(scenarios.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const removeScenario = (id: number) => {
    if (scenarios.length <= 2) return
    setScenarios(scenarios.filter(s => s.id !== id))
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/calculadora" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Calculadora
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Simulador de Escenarios</h1>
        <p className="text-klar-gray-text mb-8">¿Qué pasa si cambio de ciudad? ¿Si consigo mejor salario? Compara hasta 4 escenarios.</p>

        {/* Scenario inputs */}
        <div className="space-y-4 mb-8">
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="border border-klar-sand/50 rounded-klar p-4">
              <div className="flex items-center justify-between mb-3">
                <input
                  type="text"
                  value={scenario.name}
                  onChange={(e) => updateScenario(scenario.id, 'name', e.target.value)}
                  className="text-sm font-semibold text-klar-blue bg-transparent border-b border-transparent focus:border-klar-orange focus:outline-none"
                />
                {scenarios.length > 2 && (
                  <button onClick={() => removeScenario(scenario.id)} className="text-xs text-critical hover:underline">
                    Eliminar
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-klar-gray-text mb-1">Salario bruto/año</label>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-klar-gray-text">€</span>
                    <input
                      type="number"
                      value={scenario.salary}
                      onChange={(e) => updateScenario(scenario.id, 'salary', Number(e.target.value))}
                      className="w-full px-2 py-1.5 border border-klar-sand/50 rounded text-sm focus:outline-none focus:border-klar-orange"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-klar-gray-text mb-1">Ciudad</label>
                  <select
                    value={scenario.city}
                    onChange={(e) => updateScenario(scenario.id, 'city', e.target.value)}
                    className="w-full px-2 py-1.5 border border-klar-sand/50 rounded text-sm focus:outline-none focus:border-klar-orange"
                  >
                    {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))}

          {scenarios.length < 4 && (
            <button onClick={addScenario} className="w-full border border-dashed border-klar-sand rounded-klar p-3 text-sm text-klar-gray-text hover:border-klar-orange hover:text-klar-orange transition-colors">
              + Agregar escenario
            </button>
          )}
        </div>

        {/* Results comparison */}
        <div className="border border-klar-sand/30 rounded-klar overflow-hidden">
          <div className={`grid grid-cols-${scenarios.length + 1} bg-klar-blue text-white text-xs font-medium`} style={{ gridTemplateColumns: `1fr repeat(${scenarios.length}, 1fr)` }}>
            <div className="p-3">Métrica</div>
            {scenarios.map(s => <div key={s.id} className="p-3 text-center">{s.name}</div>)}
          </div>

          {[
            { label: 'Salario bruto', values: scenarios.map(s => `€${s.salary.toLocaleString()}/año`) },
            { label: 'Salario neto', values: scenarios.map(s => `€${estimateNet(s.salary).toLocaleString()}/mes`) },
            { label: 'Alquiler', values: scenarios.map(s => `€${CITIES.find(c => c.id === s.city)!.rent}/mes`) },
            { label: 'Gastos totales', values: scenarios.map(s => `€${getExpenses(CITIES.find(c => c.id === s.city)!.rent).toLocaleString()}/mes`) },
            { label: '🏦 Ahorro mensual', values: scenarios.map(s => {
              const savings = estimateNet(s.salary) - getExpenses(CITIES.find(c => c.id === s.city)!.rent)
              return `€${savings.toLocaleString()}/mes`
            }), highlight: true },
            { label: '📅 Ahorro anual', values: scenarios.map(s => {
              const savings = estimateNet(s.salary) - getExpenses(CITIES.find(c => c.id === s.city)!.rent)
              return `€${(savings * 12).toLocaleString()}/año`
            }), highlight: true },
          ].map((row, i) => (
            <div key={i} className="border-t border-klar-sand/20" style={{ display: 'grid', gridTemplateColumns: `1fr repeat(${scenarios.length}, 1fr)` }}>
              <div className={`p-3 text-xs ${row.highlight ? 'font-semibold text-klar-blue' : 'text-klar-gray-text'}`}>{row.label}</div>
              {row.values.map((val, j) => {
                const isMax = row.highlight && row.values.indexOf(val) === row.values.indexOf(row.values.reduce((a, b) => a > b ? a : b))
                return (
                  <div key={j} className={`p-3 text-xs text-center ${row.highlight ? 'font-semibold' : ''} ${isMax && row.highlight ? 'text-success bg-success/5' : 'text-klar-blue'}`}>
                    {val}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Winner */}
        {(() => {
          const best = scenarios.reduce((prev, curr) => {
            const prevSavings = estimateNet(prev.salary) - getExpenses(CITIES.find(c => c.id === prev.city)!.rent)
            const currSavings = estimateNet(curr.salary) - getExpenses(CITIES.find(c => c.id === curr.city)!.rent)
            return currSavings > prevSavings ? curr : prev
          })
          const bestSavings = estimateNet(best.salary) - getExpenses(CITIES.find(c => c.id === best.city)!.rent)
          return (
            <div className="mt-6 bg-success/10 border border-success/30 rounded-klar p-5 text-center">
              <p className="text-xs text-klar-gray-text mb-1">🏆 Mejor escenario:</p>
              <p className="text-lg font-bold text-klar-blue">{best.name}</p>
              <p className="text-sm text-success">€{bestSavings.toLocaleString()}/mes de ahorro → €{(bestSavings * 12).toLocaleString()}/año</p>
              <p className="text-xs text-klar-gray-text mt-1">
                {CITIES.find(c => c.id === best.city)!.name} con €{best.salary.toLocaleString()} brutos/año
              </p>
            </div>
          )
        })()}
      </div>
    </main>
  )
}
