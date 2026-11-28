import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { SITE_URL, JOURNAL_INFO } from '@/lib/siteConfig'
import { getPublicFileUrl, PublicAuthor } from '@/lib/journalPublic'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function escapeXml(str: string): string {
  return (str || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\uFFFE\uFFFF]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const cleanSiteUrl = SITE_URL.replace(/\/+$/, '')

  const { data: articles } = await supabase
    .from('published_articles')
    .select('*, issue:issue_id(title, volume, issue_number, year, slug)')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .limit(50)

  const itemsXml = (articles || []).map((art) => {
    const issue = art.issue as any
    const authors: PublicAuthor[] = Array.isArray(art.authors_json) ? art.authors_json : []
    const authorNames = authors.map((a) => a.name).join(', ')
    const articleUrl = `${cleanSiteUrl}/artigos/${art.slug}`
    const pdfUrl = getPublicFileUrl(art.pdf_url)
    const pubDate = new Date(art.published_at || art.created_at || Date.now()).toUTCString()
    const description = `[${art.section}] Autor(es): ${authorNames}. ${art.abstract || ''}`

    return `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${escapeXml(articleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(articleUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(JOURNAL_INFO.email)} (${escapeXml(authorNames)})</author>
      <category>${escapeXml(art.section || 'Artigos Científicos')}</category>
      <description>${escapeXml(description)}</description>
      ${pdfUrl ? `<enclosure url="${escapeXml(pdfUrl)}" length="0" type="application/pdf" />` : ''}
    </item>`
  }).join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(JOURNAL_INFO.name)}</title>
    <link>${escapeXml(cleanSiteUrl)}</link>
    <description>Publicação científico-acadêmica semestral em acesso aberto (ISSN ${JOURNAL_INFO.issn}).</description>
    <language>pt-br</language>
    <copyright>Associação Saber Psicanalítico (ASP) - CC-BY 4.0</copyright>
    <managingEditor>${escapeXml(JOURNAL_INFO.email)} (${escapeXml(JOURNAL_INFO.maintainer)})</managingEditor>
    <atom:link href="${escapeXml(cleanSiteUrl)}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`

  return new NextResponse(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  })
}
