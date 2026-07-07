import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'
export const alt = 'Klar — Tu camino a Alemania, sin sorpresas'

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1B2B5E 0%, #2D4A8C 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        {/* Logo / Brand */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: '#F27127',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
              fontWeight: 700,
              color: 'white',
            }}
          >
            K
          </div>
          <span
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: 'white',
              letterSpacing: '-1px',
            }}
          >
            Klar
          </span>
        </div>

        {/* Tagline */}
        <h1
          style={{
            fontSize: '56px',
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.2,
            margin: '0 0 20px 0',
          }}
        >
          Tu camino a Alemania, sin sorpresas
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: '28px',
            color: '#E8DFD5',
            textAlign: 'center',
            margin: 0,
            maxWidth: '800px',
          }}
        >
          Selector de visa · Hoja de ruta · Checklist embajada · Plan financiero
        </p>

        {/* Bottom accent */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '20px', color: '#F27127' }}>●</span>
          <span style={{ fontSize: '20px', color: '#E8DFD5' }}>
            soyklar.com — Cada paso, bien hecho.
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
