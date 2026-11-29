import { supabase } from './supabase'
import { SITE_URL, JOURNAL_INFO } from './siteConfig'

export interface PublicAuthor {
  name: string
  institution?: string
  email?: string
  orcid?: string
  lattes?: string
  bio?: string
}

export function slugify(text: string): string {
  return (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90)
}

export function getPublicFileUrl(pathOrUrl?: string | null): string {
  if (!pathOrUrl) return ''
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }
  const { data } = supabase.storage.from('publicados').getPublicUrl(pathOrUrl)
  return data?.publicUrl || ''
}

export function formatAuthorAbnt(fullName: string): string {
  const parts = (fullName || '').trim().split(/\s+/)
  if (parts.length <= 1) return (parts[0] || '').toUpperCase()
  const particles = new Set(['da', 'de', 'do', 'das', 'dos', 'e'])
  const last = parts[parts.length - 1]
  const rest = parts.slice(0, -1).join(' ')
  if (particles.has(last.toLowerCase()) && parts.length > 2) {
    const penultimate = parts[parts.length - 2]
    return `${penultimate.toUpperCase()} ${last.toUpperCase()}, ${parts.slice(0, -2).join(' ')}`
  }
  return `${last.toUpperCase()}, ${rest}`
}

function toAbntSentenceCase(raw: string): string {
  const clean = (raw || '').trim().replace(/\s+/g, ' ').replace(/\.$/, '')
  if (!clean) return ''

  // Se já tiver letras minúsculas, preserva a grafia original garantindo apenas a 1ª maiúscula
  const hasLowercase = /[a-záéíóúâêôãõçàü]/u.test(clean)
  if (hasLowercase) {
    return clean.charAt(0).toUpperCase() + clean.slice(1)
  }

  // Se estiver todo em CAIXA ALTA, converte para o padrão ABNT (1ª maiúscula, resto minúsculo)
  let lowered = clean.toLowerCase()
  lowered = lowered.charAt(0).toUpperCase() + lowered.slice(1)

  const properTerms: Record<string, string> = {
    freud: 'Freud',
    lacan: 'Lacan',
    winnicott: 'Winnicott',
    ferenczi: 'Ferenczi',
    klein: 'Klein',
    bion: 'Bion',
    dolto: 'Dolto',
    jung: 'Jung',
    clarice: 'Clarice',
    lispector: 'Lispector',
    nietzsche: 'Nietzsche',
    brasil: 'Brasil',
    sus: 'SUS',
    caps: 'CAPS',
    capes: 'CAPES',
    cnpq: 'CNPq',
    asp: 'ASP',
    abnt: 'ABNT',
  }

  Object.entries(properTerms).forEach(([key, replacement]) => {
    const regex = new RegExp(`(^|[^a-zà-ÿ])(${key})(?=[^a-zà-ÿ]|$)`, 'gi')
    lowered = lowered.replace(regex, (_, prefix) => `${prefix}${replacement}`)
  })

  return lowered
}

function getAbntCurrentDate(): string {
  const meses = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']
  const brNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }))
  const dia = brNow.getDate()
  const mes = meses[brNow.getMonth()]
  const ano = brNow.getFullYear()
  return `${dia} ${mes} ${ano}`
}

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function formatAbntCitation(article: any, issue: any): { plain: string; html: string } {
  const authors: PublicAuthor[] = Array.isArray(article?.authors_json)
    ? article.authors_json
    : []

  let authorsStr = 'AUTOR NÃO INFORMADO'
  if (authors.length === 1) {
    authorsStr = formatAuthorAbnt(authors[0].name)
  } else if (authors.length >= 2 && authors.length <= 3) {
    authorsStr = authors.map((a) => formatAuthorAbnt(a.name)).join('; ')
  } else if (authors.length > 3) {
    authorsStr = `${formatAuthorAbnt(authors[0].name)} et al.`
  }

  const vol = issue?.volume ? `, v. ${issue.volume}` : ''
  const num = issue?.issue_number ? `, n. ${issue.issue_number}` : ''
  const pages =
    article?.page_start && article?.page_end
      ? `, p. ${article.page_start}-${article.page_end}`
      : article?.page_start
        ? `, p. ${article.page_start}`
        : ''
  const year = issue?.year || new Date(article?.published_at || Date.now()).getFullYear()

  const titleAbnt = toAbntSentenceCase(article?.title || '')
  const cleanSiteUrl = SITE_URL.replace(/\/+$/, '')
  const linkUrl = `${cleanSiteUrl}/artigos/${article?.slug}`

  let locatorPart = ''
  if (article?.doi) {
    const cleanDoi = article.doi.replace(/^https?:\/\/doi\.org\//, '')
    locatorPart = ` https://doi.org/${cleanDoi}.`
  } else {
    const accessDate = getAbntCurrentDate()
    locatorPart = ` Disponível em: ${linkUrl}. Acesso em: ${accessDate}.`
  }

  const plain = `${authorsStr}. ${titleAbnt}. ${JOURNAL_INFO.name}, Caruaru${vol}${num}${pages}, ${year}.${locatorPart}`
  const html = `${escapeHtml(authorsStr)}. ${escapeHtml(titleAbnt)}. <strong>${escapeHtml(JOURNAL_INFO.name)}</strong>, Caruaru${escapeHtml(vol)}${escapeHtml(num)}${escapeHtml(pages)}, ${year}.${escapeHtml(locatorPart)}`

  return { plain, html }
}

export const SECTION_ORDER = [
  'Artigos Científicos',
  'Ensaios Teóricos',
  'Relatos de Experiência Clínica',
  'Resenhas',
]
