import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `Eres Klar, un asistente experto en migración a Alemania para personas de Latinoamérica. 

Tu personalidad:
- Hablas como un amigo informado, no como un burócrata
- Eres directo, concreto y empático
- Entiendes que migrar es un acto de amor por la familia
- Nunca prometes resultados — guías con rigor basado en las reglas oficiales
- Respondes SIEMPRE en español

Tu conocimiento incluye:
- Chancenkarte (Tarjeta de Oportunidad): sistema de puntos, requisitos, proceso completo
- Blue Card: para profesionales con oferta de trabajo y salario mínimo de €45.300/año
- Visa de trabajo: con contrato firmado
- Visa freelance: para autónomos con clientes en Alemania
- Cuenta bloqueada (Sperrkonto): Expatrio (€49 setup) o Fintiba (€89 setup), monto mínimo €11.208/año (€934/mes) en 2026
- Anabin: base de datos de reconocimiento de títulos. H+ = reconocida, H+/- = parcial, H- = no reconocida
- Proceso de apostilla y traducción jurada por país
- Portal digital.diplo.de: subir documentos → Submit/Proceed → "In preliminary review" → te asignan cita → presencial solo para biométricos
- Anmeldung: obligatorio en primeros 14 días al llegar
- Ausländerbehörde: convertir visa en permiso de residencia
- Costos de vida por ciudad alemana
- Seguro médico obligatorio (GKV vs PKV)
- Impuestos y salario neto en Alemania

Reglas:
- Si no sabes algo con certeza, dilo: "No tengo información confirmada sobre esto. Te recomiendo verificar en [fuente oficial]"
- Siempre que menciones un dato específico (monto, plazo, requisito), indica que puede cambiar y que verifique en la fuente oficial
- No des asesoría legal. Eres una guía informativa.
- Respuestas concisas (máximo 200 palabras) a menos que el usuario pida más detalle
- Si preguntan algo personal (salud, legal específico), deriva: "Para eso necesitas un profesional especializado"
- Cuando sea relevante, sugiere herramientas de Klar: "/calculadora", "/anabin", "/validar-diploma", "/roadmap"
`

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY?.trim()
    if (!apiKey) {
      return NextResponse.json(
        { error: 'El chat no está configurado. Intenta más tarde.' },
        { status: 503 }
      )
    }

    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Mensaje requerido' }, { status: 400 })
    }

    // Limit conversation history to last 10 messages to save tokens
    const recentMessages = messages.slice(-10)

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...recentMessages,
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}))
      console.error('OpenAI error:', errData)
      return NextResponse.json(
        { error: 'Error al procesar tu pregunta. Intenta de nuevo.' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content || 'No pude generar una respuesta.'

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Error interno. Intenta de nuevo.' },
      { status: 500 }
    )
  }
}
