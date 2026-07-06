import { NextResponse } from 'next/server'

import universitiesCO from '@/data/anabin/universities_colombia.json'
import universitiesMX from '@/data/anabin/universities_mx.json'
import universitiesPE from '@/data/anabin/universities_pe.json'
import universitiesCL from '@/data/anabin/universities_cl.json'
import universitiesAR from '@/data/anabin/universities_ar.json'
import universitiesBR from '@/data/anabin/universities_br.json'

const countryData = [
  { code: universitiesCO.country, name: universitiesCO.country_name, total_universities: universitiesCO.universities.length },
  { code: universitiesMX.country, name: universitiesMX.country_name, total_universities: universitiesMX.universities.length },
  { code: universitiesPE.country, name: universitiesPE.country_name, total_universities: universitiesPE.universities.length },
  { code: universitiesCL.country, name: universitiesCL.country_name, total_universities: universitiesCL.universities.length },
  { code: universitiesAR.country, name: universitiesAR.country_name, total_universities: universitiesAR.universities.length },
  { code: universitiesBR.country, name: universitiesBR.country_name, total_universities: universitiesBR.universities.length },
]

export async function GET() {
  return NextResponse.json({ countries: countryData })
}
