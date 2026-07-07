import { useState, useEffect } from 'react'

interface ExchangeRatesData {
  rates: Record<string, number>
  source: string
  last_updated: string | null
  isLive: boolean
}

const FALLBACK_RATES: Record<string, number> = {
  USD: 1.1,
  COP: 4200,
  MXN: 19,
  PEN: 4.1,
  ARS: 950,
  CLP: 1020,
  BRL: 5.8,
  BOB: 7.6,
  UYU: 43,
  PYG: 8100,
  CRC: 570,
  DOP: 65,
  GTQ: 8.5,
  HNL: 27,
}

/**
 * Hook to fetch live exchange rates from our API route.
 * Falls back to hardcoded rates if API is unavailable.
 * Caches in sessionStorage to avoid refetching on navigation.
 */
export function useExchangeRates(): ExchangeRatesData {
  const [data, setData] = useState<ExchangeRatesData>({
    rates: FALLBACK_RATES,
    source: 'Referencia',
    last_updated: null,
    isLive: false,
  })

  useEffect(() => {
    // Check sessionStorage first
    const cached = sessionStorage.getItem('klar_exchange_rates')
    if (cached) {
      try {
        const parsed = JSON.parse(cached)
        const age = Date.now() - (parsed.fetchedAt || 0)
        if (age < 60 * 60 * 1000) { // 1 hour
          setData({
            rates: parsed.rates,
            source: parsed.source,
            last_updated: parsed.last_updated,
            isLive: true,
          })
          return
        }
      } catch { /* ignore parse errors */ }
    }

    // Fetch fresh rates
    fetch('/api/exchange-rates')
      .then(res => res.json())
      .then(json => {
        if (json.rates) {
          setData({
            rates: json.rates,
            source: json.source,
            last_updated: json.last_updated || json.date,
            isLive: !json.error,
          })
          // Cache in sessionStorage
          sessionStorage.setItem('klar_exchange_rates', JSON.stringify({
            ...json,
            fetchedAt: Date.now(),
          }))
        }
      })
      .catch(() => {
        // Keep fallback rates
      })
  }, [])

  return data
}
