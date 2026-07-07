'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useExchangeRates } from '@/hooks/useExchangeRates'

const COUNTRY_CURRENCY: Record<string, { symbol: string; code: string }> = {
  CO: { symbol: '$', code: 'COP' },
  MX: { symbol: '$', code: 'MXN' },
  PE: { symbol: 'S/', code: 'PEN' },
  AR: { symbol: '$', code: 'ARS' },
  CL: { symbol: '$', code: 'CLP' },
  BR: { symbol: 'R$', code: 'BRL' },
  EC: { symbol: '$', code: 'USD' },
  VE: { symbol: '$', code: 'USD' },
  BO: { symbol: 'Bs', code: 'BOB' },
  UY: { symbol: '$', code: 'UYU' },
  PY: { symbol: '₲', code: 'PYG' },
  CR: { symbol: '₡', code: 'CRC' },
  PA: { symbol: '$', code: 'USD' },
  DO: { symbol: '$', code: 'DOP' },
  GT: { symbol: 'Q', code: 'GTQ' },
  HN: { symbol: 'L', code: 'HNL' },
  SV: { symbol: '$', code: 'USD' },
  CU: { symbol: '$', code: 'USD' },
  ES: { symbol: '€', code: 'EUR' },
}

interface PriceProps {
  amount: number
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showLocal?: boolean
}

/**
 * Displays a price in EUR with automatic local currency conversion.
 * Uses live exchange rates from European Central Bank (updated daily).
 * Reads the user's country from localStorage (set in calculadora or profile).
 */
export default function Price({ amount, className = '', size = 'md', showLocal = true }: PriceProps) {
  const [userCountry] = useLocalStorage<string>('klar_user_country', '')
  const { rates, isLive } = useExchangeRates()

  const currency = userCountry ? COUNTRY_CURRENCY[userCountry] : null
  const rate = currency ? (rates[currency.code] || 0) : 0
  const showConversion = showLocal && currency && currency.code !== 'EUR' && rate > 0

  const eurFormatted = `€${amount.toLocaleString()}`
  const localFormatted = showConversion
    ? `${currency.symbol}${Math.round(amount * rate).toLocaleString()} ${currency.code}`
    : null

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span className={`font-semibold text-klar-blue ${sizeClasses[size]}`}>
        {eurFormatted}
      </span>
      {localFormatted && (
        <span className="text-[11px] text-klar-gray-text">
          ≈ {localFormatted} {isLive && <span title="Tasa en tiempo real (BCE)">⚡</span>}
        </span>
      )}
    </span>
  )
}
