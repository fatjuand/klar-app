import { NextRequest, NextResponse } from 'next/server'

async function getStripe() {
  const { default: Stripe } = await import('stripe')
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY not configured')
  }
  return new Stripe(key, {
    apiVersion: '2026-06-24.dahlia' as any,
  })
}

const PLANS = {
  explorador: {
    name: 'Klar Explorador',
    description: 'Todo sin límites: calculadoras, validador IA, Anabin completo, escenarios.',
    price: 2499, // €24.99 in cents
    mode: 'subscription' as const,
    interval: 'month' as const,
  },
  pro: {
    name: 'Klar Pro — De por vida',
    description: 'Acceso total para siempre. Sin renovaciones. Incluye futuras actualizaciones.',
    price: 6999, // €69.99 in cents
    mode: 'payment' as const,
    interval: null,
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { plan, userEmail } = body

    if (!plan || !PLANS[plan as keyof typeof PLANS]) {
      return NextResponse.json({ error: 'Plan inválido' }, { status: 400 })
    }

    const selectedPlan = PLANS[plan as keyof typeof PLANS]
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://klar-app-tawny.vercel.app'

    let session

    const stripe = await getStripe()

    if (selectedPlan.mode === 'subscription') {
      session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        payment_method_types: ['card'],
        customer_email: userEmail || undefined,
        line_items: [
          {
            price_data: {
              currency: 'eur',
              unit_amount: selectedPlan.price,
              recurring: { interval: selectedPlan.interval! },
              product_data: {
                name: selectedPlan.name,
                description: selectedPlan.description,
              },
            },
            quantity: 1,
          },
        ],
        success_url: `${baseUrl}/pricing?success=true&plan=${plan}`,
        cancel_url: `${baseUrl}/pricing?canceled=true`,
        metadata: { plan },
      })
    } else {
      session = await stripe.checkout.sessions.create({
        mode: 'payment',
        payment_method_types: ['card'],
        customer_email: userEmail || undefined,
        line_items: [
          {
            price_data: {
              currency: 'eur',
              unit_amount: selectedPlan.price,
              product_data: {
                name: selectedPlan.name,
                description: selectedPlan.description,
              },
            },
            quantity: 1,
          },
        ],
        success_url: `${baseUrl}/pricing?success=true&plan=${plan}`,
        cancel_url: `${baseUrl}/pricing?canceled=true`,
        metadata: { plan },
      })
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    const message = error instanceof Error ? error.message : 'Error desconocido'
    return NextResponse.json(
      { error: `Error al crear sesión de pago: ${message}` },
      { status: 500 }
    )
  }
}
