import { NextResponse } from 'next/server'

/**
 * Exchange rates API route.
 * Fetches live rates from Frankfurter API (European Central Bank data).
 * No API key needed. Updates daily.
 * Caches for 1 hour to avoid excessive calls.
 */

// In-memory cache (resets on cold start, fine for Vercel serverless)
let cachedRates: Record<string, number> | null = null
let cacheTimestamp = 0
const CACHE_DURATION = 60 * 60 * 1000 // 1 hour

// Currencies we need for LATAM
const TARGET_CURRENCIES = 'USD,COP,MXN,PEN,ARS,CLP,BRL,BOB,UYU,PYG,CRC,DOP,GTQ,HNL'

export async function GET() {
  const now = Date.now()

  // Return cache if fresh
  if (cachedRates && (now - cacheTimestamp) < CACHE_DURATION) {
    return NextResponse.json({
      rates: cachedRates,
      source: 'European Central Bank (via Frankfurter)',
      cached: true,
      last_updated: new Date(cacheTimestamp).toISOString(),
    })
  }

  try {
    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?base=EUR&symbols=${TARGET_CURRENCIES}`,
      { next: { revalidate: 3600 } } // Next.js ISR cache
    )

    if (!res.ok) {
      throw new Error(`Frankfurter API error: ${res.status}`)
    }

    const data = await res.json()

    // Frankfurter returns rates as "1 EUR = X currency"
    cachedRates = data.rates
    cacheTimestamp = now

    return NextResponse.json({
      rates: cachedRates,
      source: 'European Central Bank (via Frankfurter)',
      cached: false,
      last_updated: new Date().toISOString(),
      date: data.date,
    })
  } catch (error) {
    // If API fails, return fallback hardcoded rates
    const fallbackRates: Record<string, number> = {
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

    return NextResponse.json({
      rates: fallbackRates,
      source: 'Fallback (API no disponible)',
      cached: false,
      last_updated: null,
      error: 'Could not fetch live rates, using fallback',
    })
  }
}
