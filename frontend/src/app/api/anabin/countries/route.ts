import { NextResponse } from 'next/server'

import universitiesCO from '@/data/anabin/universities_colombia.json'
import universitiesMX from '@/data/anabin/universities_mx.json'
import universitiesPE from '@/data/anabin/universities_pe.json'

const countryData = [
  { code: universitiesCO.country, name: universitiesCO.country_name, total_universities: universitiesCO.universities.length },
  { code: universitiesMX.country, name: universitiesMX.country_name, total_universities: universitiesMX.universities.length },
  { code: universitiesPE.country, name: universitiesPE.country_name, total_universities: universitiesPE.universities.length },
]

export async function GET() {
  return NextResponse.json({ countries: countryData })
}
