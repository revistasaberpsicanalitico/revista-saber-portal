import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { getPublicFileUrl } from '@/lib/journalPublic'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  if (!id) {
    return NextResponse.json({ error: 'ID não informado' }, { status: 400 })
  }

  try {
    // 1. Busca o artigo e incrementa o download no banco em segundo plano
    const { data: art } = await supabase
      .from('published_articles')
      .select('pdf_url')
      .eq('id', id)
      .maybeSingle()

    if (art?.pdf_url) {
      // Executa o incremento sem travar o redirecionamento do usuário
      supabase.rpc('increment_article_download', { row_id: id }).then(() => {})

      const publicUrl = getPublicFileUrl(art.pdf_url)
      if (publicUrl) {
        return NextResponse.redirect(publicUrl, { status: 302 })
      }
    }

    return NextResponse.json({ error: 'Arquivo não encontrado' }, { status: 404 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
