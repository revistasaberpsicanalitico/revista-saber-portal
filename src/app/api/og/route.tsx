import { ImageResponse } from 'next/og'
import { SITE_URL } from '@/lib/siteConfig'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const rawTitle = (searchParams.get('title') || 'Revista Saber Psicanalítico').trim()
  const title = rawTitle.length > 135 ? `${rawTitle.slice(0, 132)}...` : rawTitle
  const section = (searchParams.get('section') || 'Periódico Científico Semestral')
    .trim()
    .toUpperCase()

  const titleFontSize = title.length > 85 ? 36 : title.length > 50 ? 42 : 50

  let logoSrc: string | null = null
  try {
    const cleanSiteUrl = SITE_URL.replace(/\/+$/, '')
    const logoRes = await fetch(`${cleanSiteUrl}/logo-revista.png`, {
      signal: AbortSignal.timeout(3000),
    })
    if (logoRes.ok) {
      const arrBuf = await logoRes.arrayBuffer()
      const base64 = Buffer.from(arrBuf).toString('base64')
      logoSrc = `data:image/png;base64,${base64}`
    }
  } catch {
    logoSrc = null
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #0f172a 100%)',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: 10,
            background: '#f59e0b',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            padding: '52px 64px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 290,
              height: 360,
              background: '#ffffff',
              borderRadius: 24,
              padding: 28,
              marginRight: 52,
              boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
            }}
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt="Revista Saber Psicanalítico"
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  fontSize: 64,
                  fontWeight: 700,
                  color: '#1e1b4b',
                }}
              >
                RSP
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                alignSelf: 'flex-start',
                padding: '8px 18px',
                borderRadius: 999,
                background: 'rgba(245, 158, 11, 0.18)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
                color: '#fcd34d',
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 1.2,
                marginBottom: 22,
              }}
            >
              REVISTA SABER PSICANALÍTICO • ISSN 3086-8416
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: 20,
                fontWeight: 700,
                color: '#a5b4fc',
                letterSpacing: 1,
                marginBottom: 14,
              }}
            >
              {section}
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: titleFontSize,
                fontWeight: 700,
                color: '#ffffff',
                lineHeight: 1.22,
                marginBottom: 28,
              }}
            >
              {title}
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: 19,
                color: '#cbd5e1',
                borderTop: '1px solid rgba(255,255,255,0.16)',
                paddingTop: 18,
              }}
            >
              revistasaberpsicanalitico.com.br  •  Acesso Aberto (CC-BY 4.0)  •  ASP
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
