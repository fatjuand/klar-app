'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const COUNTRIES = [
  { id: 'CO', name: 'Colombia', symbol: '$', rate: 4200, code: 'COP', transferFee: 5, wiseAvailable: true },
  { id: 'MX', name: 'México', symbol: '$', rate: 19, code: 'MXN', transferFee: 4, wiseAvailable: true },
  { id: 'PE', name: 'Perú', symbol: 'S/', rate: 4.1, code: 'PEN', transferFee: 5, wiseAvailable: true },
  { id: 'AR', name: 'Argentina', symbol: '$', rate: 950, code: 'ARS', transferFee: 8, wiseAvailable: true },
  { id: 'CL', name: 'Chile', symbol: '$', rate: 1020, code: 'CLP', transferFee: 5, wiseAvailable: true },
  { id: 'BR', name: 'Brasil', symbol: 'R$', rate: 5.8, code: 'BRL', transferFee: 4, wiseAvailable: true },
  { id: 'EC', name: 'Ecuador', symbol: '$', rate: 1.1, code: 'USD', transferFee: 5, wiseAvailable: true },
  { id: 'VE', name: 'Venezuela', symbol: '$', rate: 1.1, code: 'USD', transferFee: 10, wiseAvailable: false },
]

export default function RemesasPage() {
  const [userCountry] = useLocalStorage<string>('klar_user_country', 'CO')
  const [netSalary, setNetSalary] = useState(2500)
  const [monthlyExpenses, setMonthlyExpenses] = useState(1500)
  const [savingsGoal, setSavingsGoal] = useState(300)
  const [destCountry, setDestCountry] = useState(userCountry || 'CO')

  const country = COUNTRIES.find(c => c.id === destCountry) || COUNTRIES[0]
  const availableForRemittance = Math.max(0, netSalary - monthlyExpenses - savingsGoal)
  const localAmount = Math.round(availableForRemittance * country.rate)
  const afterFees = Math.round(availableForRemittance * (1 - country.transferFee / 100))
  const localAfterFees = Math.round(afterFees * country.rate)

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/calculadora" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Calculadora
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">Simulador de Remesas</h1>
        <p className="text-klar-gray-text mb-8">¿Cuánto puedes enviar a tu familia cada mes después de tus gastos y ahorro?</p>

        <div className="space-y-6 mb-8">
          {/* Net salary */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">Tu salario neto mensual en Alemania</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input type="number" value={netSalary} onChange={(e) => setNetSalary(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange" />
              <span className="text-sm text-klar-gray-text">/mes</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">Si no sabes tu neto, usa la calculadora de salario primero.</p>
          </div>

          {/* Monthly expenses */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">Tus gastos mensuales en Alemania</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input type="number" value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange" />
              <span className="text-sm text-klar-gray-text">/mes</span>
            </div>
          </div>

          {/* Savings */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">¿Cuánto quieres ahorrar para ti?</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-klar-gray-text">€</span>
              <input type="number" value={savingsGoal} onChange={(e) => setSavingsGoal(Number(e.target.value) || 0)}
                className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange" />
              <span className="text-sm text-klar-gray-text">/mes</span>
            </div>
            <p className="text-xs text-klar-gray-text mt-1">Fondo de emergencia, inversiones, metas personales.</p>
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-medium text-klar-blue mb-2">¿A qué país envías?</label>
            <select value={destCountry} onChange={(e) => setDestCountry(e.target.value)}
              className="w-full px-4 py-3 border border-klar-sand/50 rounded-klar text-sm focus:outline-none focus:border-klar-orange">
              {COUNTRIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="border border-klar-sand/30 rounded-klar p-6">
          {/* Breakdown */}
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-klar-gray-text">Salario neto</span>
              <span className="text-klar-blue">€{netSalary.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-klar-gray-text">- Gastos en Alemania</span>
              <span className="text-critical">-€{monthlyExpenses.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-klar-gray-text">- Ahorro personal</span>
              <span className="text-critical">-€{savingsGoal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold border-t border-klar-sand/30 pt-2">
              <span className="text-klar-blue">= Disponible para enviar</span>
              <span className={availableForRemittance > 0 ? 'text-success' : 'text-critical'}>€{availableForRemittance.toLocaleString()}/mes</span>
            </div>
          </div>

          {/* What your family receives */}
          {availableForRemittance > 0 ? (
            <div className="bg-success/10 border border-success/30 rounded-klar p-5 text-center">
              <p className="text-xs text-klar-gray-text mb-1">Tu familia en {country.name} recibe:</p>
              <p className="text-3xl font-bold text-success">
                {country.symbol}{localAfterFees.toLocaleString()} {country.code}/mes
              </p>
              <p className="text-xs text-klar-gray-text mt-2">
                (€{afterFees.toLocaleString()} después de comisiones ~{country.transferFee}%)
              </p>
              <div className="mt-4 pt-4 border-t border-success/20 grid grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-xs text-klar-gray-text">Al año enviarías:</p>
                  <p className="text-sm font-semibold text-klar-blue">{country.symbol}{(localAfterFees * 12).toLocaleString()} {country.code}</p>
                  <p className="text-xs text-klar-gray-text">(€{(afterFees * 12).toLocaleString()})</p>
                </div>
                <div>
                  <p className="text-xs text-klar-gray-text">Comisiones al año:</p>
                  <p className="text-sm font-semibold text-critical">€{((availableForRemittance - afterFees) * 12).toLocaleString()}</p>
                  <p className="text-xs text-klar-gray-text">en fees de transferencia</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-warning/10 border border-warning/30 rounded-klar p-5 text-center">
              <p className="text-sm text-warning font-medium">⚠️ Con estos números no te queda margen para enviar.</p>
              <p className="text-xs text-klar-gray-text mt-2">Opciones: reducir gastos, aumentar ingreso, o reducir ahorro personal temporalmente.</p>
            </div>
          )}

          {/* Tips */}
          <div className="mt-6 space-y-2">
            <p className="text-xs font-semibold text-klar-blue">💡 Tips para reducir comisiones:</p>
            <ul className="text-xs text-klar-gray-text space-y-1">
              {country.wiseAvailable && <li>• <strong>Wise:</strong> ~1-2% de comisión real (mucho menos que bancos tradicionales)</li>}
              <li>• <strong>Enviar montos grandes menos frecuente</strong> en vez de poco cada semana (algunas plataformas cobran fee fijo)</li>
              <li>• <strong>Evitar bancos alemanes</strong> para transferencias internacionales (cobran €15-30 por operación + spread malo)</li>
              <li>• <strong>Comparar siempre</strong> en el momento: Wise vs Remitly vs Western Union — la mejor opción cambia según el día</li>
            </ul>
          </div>
        </div>

        <p className="text-xs text-klar-gray-text text-center mt-6">
          Tasas de cambio y comisiones son referencias. Verifica al momento de enviar.
        </p>
      </div>
    </main>
  )
}
