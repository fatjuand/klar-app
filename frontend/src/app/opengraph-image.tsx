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
          background: 'linear-gradient(135deg, #1A2744 0%, #2D4A7C 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          position: 'relative',
        }}
      >
        {/* Top mint accent bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'linear-gradient(90deg, #5BBFA0 0%, #E85D20 100%)',
          }}
        />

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
              width: '68px',
              height: '68px',
              borderRadius: '16px',
              background: '#E85D20',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '38px',
              fontWeight: 700,
              color: 'white',
            }}
          >
            K
          </div>
          <span
            style={{
              fontSize: '52px',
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
            fontSize: '54px',
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.2,
            margin: '0 0 24px 0',
          }}
        >
          Tu camino a Alemania, sin sorpresas
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: '26px',
            color: '#B8E4D8',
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
            gap: '10px',
          }}
        >
          <span style={{ fontSize: '20px', color: '#5BBFA0' }}>●</span>
          <span style={{ fontSize: '20px', color: '#E6F7F2' }}>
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
