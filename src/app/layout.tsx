import type { Metadata } from 'next'
import './globals.css'
import { SITE_URL, JOURNAL_INFO } from '@/lib/siteConfig'

const cleanSiteUrl = SITE_URL.replace(/\/+$/, '')
const defaultOgImage = `${cleanSiteUrl}/api/og?title=${encodeURIComponent(JOURNAL_INFO.name)}&section=Publicação%20Científica%20Semestral`

export const metadata: Metadata = {
  metadataBase: new URL(cleanSiteUrl),
  title: `${JOURNAL_INFO.name} | ISSN ${JOURNAL_INFO.issn}`,
  description:
    'Publicação técnico-científica semestral em acesso aberto da Associação Saber Psicanalítico (ASP), dedicada à teoria, clínica e interlocuções da Psicanálise.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: cleanSiteUrl,
    siteName: JOURNAL_INFO.name,
    title: `${JOURNAL_INFO.name} | ISSN ${JOURNAL_INFO.issn}`,
    description:
      'Periódico científico semestral em acesso aberto (CC-BY 4.0) da Associação Saber Psicanalítico (ASP).',
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: JOURNAL_INFO.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${JOURNAL_INFO.name} | ISSN ${JOURNAL_INFO.issn}`,
    description:
      'Publicação técnico-científica semestral em acesso aberto da Associação Saber Psicanalítico (ASP).',
    images: [defaultOgImage],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 antialiased">{children}</body>
    </html>
  )
}
