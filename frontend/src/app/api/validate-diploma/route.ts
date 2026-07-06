import { NextRequest, NextResponse } from 'next/server'

// Anabin data loaded at build time (imported as JSON)
import universitiesCO from '@/data/anabin/universities_colombia.json'
import universitiesMX from '@/data/anabin/universities_mx.json'
import universitiesPE from '@/data/anabin/universities_pe.json'

const allUniversities = [
  ...universitiesCO.universities.map(u => ({ ...u, country_code: 'CO' })),
  ...universitiesMX.universities.map(u => ({ ...u, country_code: 'MX' })),
  ...universitiesPE.universities.map(u => ({ ...u, country_code: 'PE' })),
]

export async function POST(request: NextRequest) {
  try {
    const { image_base64 } = await request.json()

    if (!image_base64) {
      return NextResponse.json(
        { success: false, error: 'No se recibió ninguna imagen.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.OPENAI_API_KEY?.trim()
    if (!apiKey) {
      // Diagnostic: show what's happening with the env var
      const rawKey = process.env.OPENAI_API_KEY
      const envKeys = Object.keys(process.env).filter(k => k.includes('OPENAI') || k.includes('openai'))
      return NextResponse.json({
        success: false,
        error: 'El servicio de validación no está configurado. Contacta al administrador.',
        debug: {
          has_raw_key: rawKey !== undefined,
          raw_key_length: rawKey?.length ?? 0,
          raw_key_type: typeof rawKey,
          trimmed_length: rawKey?.trim().length ?? 0,
          first_chars: rawKey?.substring(0, 5) ?? 'undefined',
          matching_env_keys: envKeys,
        }
      })
    }

    // Step 1: Extract university info from image using GPT-4o-mini Vision
    const extracted = await extractFromImage(image_base64, apiKey)

    if (!extracted.university_name) {
      return NextResponse.json({
        success: false,
        error: extracted.error || 'No pudimos identificar la universidad en la imagen. Intenta con una foto más clara del diploma.',
        extracted,
        anabin_results: [],
      })
    }

    // Step 2: Search in Anabin database
    const anabinResults = searchUniversity(extracted.university_name)

    // Determine status message
    let statusMessage: string
    if (anabinResults.length > 0) {
      statusMessage = getStatusMessage(anabinResults[0].status)
    } else {
      statusMessage = `No encontramos '${extracted.university_name}' en nuestra base de datos de Anabin. Esto NO significa que no esté reconocida — solo que necesitas verificar directamente en anabin.kmk.org`
    }

    return NextResponse.json({
      success: true,
      extracted,
      anabin_results: anabinResults.slice(0, 3),
      status_message: statusMessage,
    })
  } catch (error) {
    console.error('Diploma validation error:', error)
    return NextResponse.json(
      { success: false, error: 'Error inesperado al procesar la imagen. Intenta de nuevo.' },
      { status: 500 }
    )
  }
}

async function extractFromImage(imageBase64: string, apiKey: string) {
  const prompt = `Analiza esta imagen de un diploma o título universitario. Extrae la siguiente información:
1. Nombre completo de la universidad
2. Nombre del programa/carrera
3. Nombre del graduado (si es visible)
4. Fecha de grado (si es visible)
5. País de la universidad

Responde SOLO en formato JSON con estas claves:
{
  "university_name": "nombre exacto de la universidad",
  "program": "nombre de la carrera/programa",
  "graduate_name": "nombre del graduado o null",
  "graduation_date": "fecha o null",
  "country": "país de la universidad"
}

Si no puedes identificar algún campo, pon null. Si la imagen no es un diploma, pon todos los campos en null.`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                  detail: 'low',
                },
              },
            ],
          },
        ],
        max_tokens: 300,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('OpenAI API error:', response.status, errorData)
      return { university_name: null, error: `Error de la API de IA (${response.status}). Intenta de nuevo.` }
    }

    const data = await response.json()
    let content = data.choices[0].message.content.trim()

    // Clean markdown code blocks if present
    if (content.startsWith('```')) {
      content = content.split('\n').slice(1).join('\n').replace(/```$/, '').trim()
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Image extraction error:', error)
    return { university_name: null, error: 'Error al analizar la imagen. Intenta con otro formato o resolución.' }
  }
}

function searchUniversity(query: string) {
  const queryLower = query.toLowerCase().trim()
  if (queryLower.length < 2) return []

  const results = allUniversities.filter(uni => {
    const nameLower = uni.name.toLowerCase()
    const cityLower = (uni.city || '').toLowerCase()
    return nameLower.includes(queryLower) || queryLower.includes(nameLower) || cityLower.includes(queryLower)
  })

  // Also do fuzzy matching — check if any word from the query matches
  if (results.length === 0) {
    const queryWords = queryLower.split(/\s+/).filter(w => w.length > 3)
    const fuzzyResults = allUniversities.filter(uni => {
      const nameLower = uni.name.toLowerCase()
      return queryWords.some(word => nameLower.includes(word))
    })
    results.push(...fuzzyResults)
  }

  // Sort: H+ first
  const statusOrder: Record<string, number> = { 'H+': 0, 'H+/-': 1, 'H-': 2 }
  results.sort((a, b) => (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3))

  return results.slice(0, 5)
}

function getStatusMessage(status: string): string {
  const messages: Record<string, string> = {
    'H+': '✅ ¡Buenas noticias! Tu universidad está RECONOCIDA (H+) en Alemania. Tu título suma los puntos completos para la Chancenkarte.',
    'H+/-': '⚠️ Tu universidad está PARCIALMENTE reconocida (H+/-). Algunos programas están reconocidos y otros no. Recomendamos verificar tu programa específico en anabin.kmk.org o solicitar evaluación a KMK.',
    'H-': '❌ Tu institución NO está reconocida como universitaria (H-) en Alemania. Pero no te desanimes — puede contar como formación técnica/vocacional (+3 puntos). Necesitas solicitar evaluación a ZAB.',
  }
  return messages[status] || 'Estado desconocido. Verifica en anabin.kmk.org'
}
