'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const CURRENCY_DATA: Record<string, { symbol: string; rate: number; code: string }> = {
  CO: { symbol: '$', rate: 4200, code: 'COP' },
  MX: { symbol: '$', rate: 19, code: 'MXN' },
  PE: { symbol: 'S/', rate: 4.1, code: 'PEN' },
  AR: { symbol: '$', rate: 950, code: 'ARS' },
  CL: { symbol: '$', rate: 1020, code: 'CLP' },
  BR: { symbol: 'R$', rate: 5.8, code: 'BRL' },
}

function getRequiredGross(targetNet: number): number {
  // Inverse calculation: given net, estimate gross
  // Approximation: net ≈ gross * (1 - 0.204 - taxRate)
  // Iterative approach
  let gross = targetNet * 1.7
  for (let i = 0; i < 10; i++) {
    const taxRate = gross <= 11784 ? 0 : gross <= 17005 ? 0.14 : gross <= 66760 ? 0.24 : 0.32
    const net = gross * (1 - 0.204 - taxRate)
    const diff = targetNet - net
    gross += diff * 1.5
  }
  return Math.round(gross)
}

export default function MetaAhorroPage() {
  const [targetAmount, setTargetAmount] = useState(10000)
  const [months, setMonths] = useState(12)
  const [monthlyExpenses, setMonthlyExpenses] = useState(1500)
  const [userCountry] = useLocalStorage<string>('klar_user_country', '')

  const monthlySavingsNeeded = Math.ceil(targetAmount / months)
  const monthlyNetNeeded = monthlySavingsNeeded + monthlyExpenses
  const annualNetNeeded = monthlyNetNeeded * 12
  const annualGrossNeeded = getRequiredGross(annualNetNeeded)

  const currency = userCountry ? CURRENCY_DATA[userCountry] : null
  const formatLocal = (eur: number) => {
    if (!currency || currency.code === 'EUR') return ''
    return ` ≈ ${currency.symbol}${Math.round(eur * currency.rate).toLocaleString()} ${currency.code}`
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/calculadora" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Calculadora
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Meta de Ahorro</h1>
        <p className="text-klar-gray-text mb-8">¿Cuánto necesitas ganar para alcanzar tu meta de ahorro en Alemania?</p>

        <div className="space-y-6 mb-8">
          {/* Target amount */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">¿Cuánto quieres ahorrar?</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input type="number" value={targetAmount} onChange={(e) => setTargetAmount(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange" />
            </div>
            <p className="text-xs text-klar-gray-text mt-1">Ejemplos: €5.000 (emergencia), €10.000 (inversión), €20.000 (entrada piso)</p>
          </div>

          {/* Months */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">¿En cuántos meses?</label>
            <div className="flex gap-2">
              {[6, 12, 18, 24, 36].map(m => (
                <button key={m} onClick={() => setMonths(m)}
                  className={`px-4 py-2 rounded-klar text-sm ${months === m ? 'bg-klar-orange text-white' : 'border border-klar-sand/50 text-klar-blue'}`}>
                  {m} meses
                </button>
              ))}
            </div>
          </div>

          {/* Monthly expenses */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">Tus gastos mensuales estimados</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input type="number" value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange" />
              <span className="text-sm text-klar-gray-text">/mes</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">Si no sabes, usa la calculadora de gastos mensuales primero.</p>
          </div>
        </div>

        {/* Result */}
        <div className="border border-klar-sand/30 rounded-klar p-6 space-y-4">
          <div className="text-center">
            <p className="text-xs text-klar-gray-text mb-1">Para ahorrar €{targetAmount.toLocaleString()} en {months} meses necesitas:</p>
            <p className="text-3xl font-bold text-klar-blue">€{monthlySavingsNeeded.toLocaleString()}/mes</p>
            <p className="text-xs text-klar-gray-text">de ahorro neto</p>
          </div>

          <div className="border-t border-klar-sand/30 pt-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-klar-gray-text">Ahorro mensual necesario</span>
              <span className="text-sm font-medium text-klar-blue">€{monthlySavingsNeeded.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-klar-gray-text">+ Gastos mensuales</span>
              <span className="text-sm font-medium text-klar-blue">€{monthlyExpenses.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-klar-sand/30 pt-2">
              <span className="text-sm font-semibold text-klar-blue">= Salario neto mínimo</span>
              <span className="text-sm font-bold text-klar-orange">€{monthlyNetNeeded.toLocaleString()}/mes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-semibold text-klar-blue">= Salario bruto anual necesario</span>
              <span className="text-sm font-bold text-klar-blue">€{annualGrossNeeded.toLocaleString()}/año</span>
            </div>
            {currency && currency.code !== 'EUR' && (
              <p className="text-xs text-klar-gray-text text-right">
                {formatLocal(annualGrossNeeded)} brutos/año
              </p>
            )}
          </div>

          {/* Reality check */}
          <div className={`rounded-klar p-4 ${annualGrossNeeded <= 55000 ? 'bg-success/10' : annualGrossNeeded <= 75000 ? 'bg-info/10' : 'bg-warning/10'}`}>
            <p className="text-xs font-medium text-klar-blue mb-1">📊 ¿Es realista?</p>
            {annualGrossNeeded <= 45000 && (
              <p className="text-xs text-success">✅ Muy alcanzable. Incluso trabajos de entrada en Alemania pagan esto.</p>
            )}
            {annualGrossNeeded > 45000 && annualGrossNeeded <= 55000 && (
              <p className="text-xs text-success">✅ Alcanzable con 2-3 años de experiencia en IT, ingeniería o finanzas.</p>
            )}
            {annualGrossNeeded > 55000 && annualGrossNeeded <= 75000 && (
              <p className="text-xs text-info">👍 Requiere experiencia senior o sector bien pagado (IT senior, finanzas, consultoría).</p>
            )}
            {annualGrossNeeded > 75000 && (
              <p className="text-xs text-warning">⚠️ Salario alto — típico de roles de liderazgo, arquitecto de software, o medicina especializada. Considera reducir gastos o extender el plazo.</p>
            )}
          </div>
        </div>

        <p className="text-xs text-klar-gray-text text-center mt-6">
          Estimación basada en Steuerklasse I (soltero). El cálculo real puede variar según deducciones.
        </p>

        {/* Monthly progress visualization */}
        <div className="mt-8 border border-klar-sand/30 rounded-klar p-5">
          <p className="text-sm font-semibold text-klar-blue mb-4">📈 Tu progreso mes a mes</p>
          <div className="space-y-2">
            {Array.from({ length: Math.min(months, 24) }, (_, i) => {
              const accumulated = monthlySavingsNeeded * (i + 1)
              const percentage = Math.min(100, Math.round((accumulated / targetAmount) * 100))
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[10px] text-klar-gray-text w-12 text-right">Mes {i + 1}</span>
                  <div className="flex-1 h-4 bg-klar-sand/30 rounded-full overflow-hidden">
                    <div
                      className={`h-4 rounded-full transition-all ${percentage >= 100 ? 'bg-success' : 'bg-klar-orange'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-klar-blue w-20 text-right">
                    €{accumulated.toLocaleString()}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="mt-3 flex justify-between text-xs text-klar-gray-text">
            <span>€0</span>
            <span className="font-medium text-success">Meta: €{targetAmount.toLocaleString()} ✓</span>
          </div>
        </div>
      </div>
    </main>
  )
}
