'use client'

import { useLocalStorage } from '@/hooks/useLocalStorage'

const CURRENCY_DATA: Record<string, { symbol: string; rate: number; code: string }> = {
  CO: { symbol: '$', rate: 4200, code: 'COP' },
  MX: { symbol: '$', rate: 19, code: 'MXN' },
  PE: { symbol: 'S/', rate: 4.1, code: 'PEN' },
  AR: { symbol: '$', rate: 950, code: 'ARS' },
  CL: { symbol: '$', rate: 1020, code: 'CLP' },
  BR: { symbol: 'R$', rate: 5.8, code: 'BRL' },
  EC: { symbol: '$', rate: 1.1, code: 'USD' },
  VE: { symbol: '$', rate: 1.1, code: 'USD' },
  BO: { symbol: 'Bs', rate: 7.6, code: 'BOB' },
  UY: { symbol: '$', rate: 43, code: 'UYU' },
  PY: { symbol: '₲', rate: 8100, code: 'PYG' },
  CR: { symbol: '₡', rate: 570, code: 'CRC' },
  PA: { symbol: '$', rate: 1.1, code: 'USD' },
  DO: { symbol: '$', rate: 65, code: 'DOP' },
  GT: { symbol: 'Q', rate: 8.5, code: 'GTQ' },
  HN: { symbol: 'L', rate: 27, code: 'HNL' },
  SV: { symbol: '$', rate: 1.1, code: 'USD' },
  CU: { symbol: '$', rate: 1.1, code: 'USD' },
  ES: { symbol: '€', rate: 1, code: 'EUR' },
}

interface PriceProps {
  amount: number
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showLocal?: boolean
}

/**
 * Displays a price in EUR with automatic local currency conversion.
 * Reads the user's country from localStorage (set in calculadora or profile).
 */
export default function Price({ amount, className = '', size = 'md', showLocal = true }: PriceProps) {
  const [userCountry] = useLocalStorage<string>('klar_user_country', '')

  const currency = userCountry ? CURRENCY_DATA[userCountry] : null
  const showConversion = showLocal && currency && currency.code !== 'EUR'

  const eurFormatted = `€${amount.toLocaleString()}`
  const localFormatted = showConversion
    ? `${currency.symbol}${Math.round(amount * currency.rate).toLocaleString()} ${currency.code}`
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
          ≈ {localFormatted}
        </span>
      )}
    </span>
  )
}
