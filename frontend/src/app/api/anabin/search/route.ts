import { NextRequest, NextResponse } from 'next/server'

import universitiesCO from '@/data/anabin/universities_colombia.json'
import universitiesMX from '@/data/anabin/universities_mx.json'
import universitiesPE from '@/data/anabin/universities_pe.json'
import universitiesCL from '@/data/anabin/universities_cl.json'
import universitiesAR from '@/data/anabin/universities_ar.json'
import universitiesBR from '@/data/anabin/universities_br.json'

const allUniversities = [
  ...universitiesCO.universities.map(u => ({ ...u, country_code: 'CO' })),
  ...universitiesMX.universities.map(u => ({ ...u, country_code: 'MX' })),
  ...universitiesPE.universities.map(u => ({ ...u, country_code: 'PE' })),
  ...universitiesCL.universities.map(u => ({ ...u, country_code: 'CL' })),
  ...universitiesAR.universities.map(u => ({ ...u, country_code: 'AR' })),
  ...universitiesBR.universities.map(u => ({ ...u, country_code: 'BR' })),
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.trim() || ''
  const country = searchParams.get('country')?.trim().toUpperCase() || null

  if (query.length < 2) {
    return NextResponse.json({
      query,
      country,
      total: 0,
      results: [],
      disclaimer: 'Información de referencia basada en anabin.kmk.org. Verifica siempre en la fuente oficial.',
    })
  }

  const queryLower = query.toLowerCase()

  let filtered = allUniversities

  // Filter by country if provided
  if (country) {
    filtered = filtered.filter(u => u.country_code === country)
  }

  // Search by name, city, or aliases
  let results = filtered.filter(uni => {
    const nameLower = uni.name.toLowerCase()
    const cityLower = (uni.city || '').toLowerCase()
    const aliases = (uni as any).aliases as string[] | undefined
    const aliasMatch = aliases?.some(
      alias => alias.toLowerCase().includes(queryLower) || queryLower.includes(alias.toLowerCase())
    ) ?? false
    return nameLower.includes(queryLower) || cityLower.includes(queryLower) || aliasMatch
  })

  // Fuzzy fallback: match by individual words (must match a full word in name or alias)
  if (results.length === 0) {
    const queryWords = queryLower.split(/\s+/).filter(w => w.length > 2)
    results = filtered.filter(uni => {
      const nameLower = uni.name.toLowerCase()
      const nameWords = nameLower.split(/\s+/)
      const aliases = (uni as any).aliases as string[] | undefined

      // Each query word must match the START of a word in name or be contained in an alias
      const nameMatch = queryWords.some(word =>
        nameWords.some(nw => nw.startsWith(word) || word.startsWith(nw))
      )
      const aliasMatch = aliases?.some(
        alias => queryWords.some(word => alias.toLowerCase().startsWith(word) || word.startsWith(alias.toLowerCase()))
      ) ?? false
      return nameMatch || aliasMatch
    })
  }

  // Sort: exact alias matches first, then prefix matches, then by status (H+ > H+/- > H-)
  const statusOrder: Record<string, number> = { 'H+': 0, 'H+/-': 1, 'H-': 2 }
  results.sort((a, b) => {
    const aAliases = (a as any).aliases as string[] | undefined
    const bAliases = (b as any).aliases as string[] | undefined
    const aExactAlias = aAliases?.some(alias => alias.toLowerCase() === queryLower) ? 0 : 1
    const bExactAlias = bAliases?.some(alias => alias.toLowerCase() === queryLower) ? 0 : 1
    if (aExactAlias !== bExactAlias) return aExactAlias - bExactAlias
    const aExact = a.name.toLowerCase().startsWith(queryLower) ? 0 : 1
    const bExact = b.name.toLowerCase().startsWith(queryLower) ? 0 : 1
    if (aExact !== bExact) return aExact - bExact
    return (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3)
  })

  const limited = results.slice(0, 10)

  return NextResponse.json({
    query,
    country,
    total: limited.length,
    results: limited,
    disclaimer: 'Información de referencia basada en anabin.kmk.org. Verifica siempre en la fuente oficial.',
  })
}
