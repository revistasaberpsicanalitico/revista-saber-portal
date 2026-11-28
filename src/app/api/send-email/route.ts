import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xpojuyyyjnmcumcvagfr.supabase.co'
const supabaseAnonKey = 'sb_publishable_NvKssLRnCk83QFWJlDzm-A_38Vb5aXr'

export async function POST(req: Request) {
  try {
    // 1. Exige usuário autenticado (token Bearer enviado pelo portal)
    const authHeader = req.headers.get('authorization') || ''
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : ''

    if (!token) {
      console.warn('send-email bloqueado (401): token ausente')
      return NextResponse.json(
        { error: 'Não autorizado. É necessário estar conectado ao portal.' },
        { status: 401 }
      )
    }

    const userSupabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    })

    const { data: userData, error: userError } = await userSupabase.auth.getUser(token)
    if (userError || !userData?.user) {
      console.warn('send-email bloqueado (401):', userError?.message)
      return NextResponse.json({ error: 'Sessão inválida ou expirada.' }, { status: 401 })
    }

    const user = userData.user
    const { data: callerProfile } = await userSupabase
      .from('profiles')
      .select('role, email')
      .eq('id', user.id)
      .maybeSingle()

    const { to, subject, title, message, actionText, actionUrl } = await req.json()

    const recipients: string[] = (Array.isArray(to) ? to : [to])
      .map((addr) => String(addr || '').trim())
      .filter(Boolean)

    if (recipients.length === 0) {
      return NextResponse.json({ error: 'Destinatário não informado' }, { status: 400 })
    }

    // 2. Apenas Editor-Chefe e Editor-Adjunto podem enviar e-mails para terceiros
    const callerRole = callerProfile?.role || 'author'
    const isEditor = callerRole === 'editor' || callerRole === 'editor_adjunto'

    if (!isEditor) {
      const ownEmail = (user.email || callerProfile?.email || '').trim().toLowerCase()
      const allowedTargets = new Set(
        [
          ownEmail,
          'revistasaberpsicanalitico@gmail.com',
          'revista@asppsicanalise.com.br',
        ].filter(Boolean)
      )

      const hasForbiddenTarget = recipients.some(
        (addr) => !allowedTargets.has(addr.toLowerCase())
      )

      if (hasForbiddenTarget) {
        console.warn('send-email bloqueado (403) para role:', callerRole)
        return NextResponse.json(
          { error: 'Apenas a Editoria pode enviar comunicados para terceiros.' },
          { status: 403 }
        )
      }
    }

    const resendApiKey = process.env.RESEND_API_KEY || ''
    const officialEmail = 'revista@asppsicanalise.com.br'
    const gmailUser = process.env.GMAIL_USER || 'revistasaberpsicanalitico@gmail.com'
    const gmailPass = process.env.GMAIL_APP_PASSWORD || ''

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
            .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
            .header { background: #ffffff; padding: 28px 24px; text-align: center; border-bottom: 2px solid #e2e8f0; }
            .logo-revista { max-height: 85px; width: auto; display: block; margin: 0 auto 10px; }
            .body { padding: 32px 28px; font-size: 14px; line-height: 1.6; color: #334155; }
            .title { font-size: 17px; font-weight: 700; color: #0f172a; margin-bottom: 14px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
            .btn { display: inline-block; background: #4f46e5; color: #ffffff !important; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px; margin: 24px 0; }
            .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 24px 20px; text-align: center; font-size: 11px; color: #64748b; line-height: 1.5; }
            .logo-asp { max-height: 38px; width: auto; display: block; margin: 0 auto 10px; }
            .tip { background: #fffbeb; border: 1px solid #fef3c7; color: #92400e; padding: 10px; border-radius: 8px; font-size: 11px; margin-top: 20px; text-align: left; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <img src="https://revistasaberpsicanalitico.com.br/logo-revista.png" alt="Revista Saber Psicanalítico" class="logo-revista" />
              <div style="font-size: 11px; color: #4338ca; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">
                ISSN 3086-8416 • Sistema Editorial
              </div>
            </div>
            <div class="body">
              <div class="title">${title || 'Notificação Editorial'}</div>
              <div style="white-space: pre-line;">${message}</div>
              ${actionUrl ? `<div style="text-align: center;"><a href="${actionUrl}" class="btn">${actionText || 'Acessar o Portal'}</a></div>` : ''}
              
              <div class="tip">
                <strong>Importante:</strong> Para garantir o recebimento dos avisos editoriais e comunicados da Revista Saber Psicanalítico, certifique-se de marcar esta mensagem como <em>"Não é spam"</em> ou adicionar <em>${officialEmail}</em> aos seus contatos.
              </div>
            </div>
            <div class="footer">
              <img src="https://revistasaberpsicanalitico.com.br/logo-asp.png" alt="ASP" class="logo-asp" />
              <p style="margin: 0; font-weight: 600; color: #334155;">Associação Saber Psicanalítico (ASP) — Entidade Mantenedora</p>
              <p style="margin: 4px 0 0;">CNPJ: 44.966.907/0001-85 • Rua Visconde de Inhaúma, 1361, sala 408 — Caruaru/PE</p>
              <p style="margin: 4px 0 0;">Revista: <a href="https://revistasaberpsicanalitico.com.br" style="color: #4f46e5; text-decoration: none;">revistasaberpsicanalitico.com.br</a> • Mantenedora: <a href="https://www.asppsicanalise.com.br" style="color: #4f46e5; text-decoration: none;">www.asppsicanalise.com.br</a></p>
              <p style="margin: 4px 0 0;">Contato: ${officialEmail}</p>
            </div>
          </div>
        </body>
      </html>
    `

    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `Revista Saber Psicanalítico <${officialEmail}>`,
          to: recipients,
          reply_to: officialEmail,
          subject,
          html: htmlContent,
        }),
      })

      if (resendRes.ok) {
        const resendData = await resendRes.json()
        return NextResponse.json({ success: true, provider: 'resend', id: resendData.id })
      }

      const errDetail = await resendRes.text()
      console.warn('Falha ao enviar pelo Resend, tentando fallback Gmail:', errDetail)
    }

    if (!gmailPass) {
      return NextResponse.json({
        status: 'warning',
        message: 'Nem RESEND_API_KEY nem GMAIL_APP_PASSWORD estão configuradas na Vercel',
      })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    })

    await transporter.sendMail({
      from: `"Revista Saber Psicanalítico" <${gmailUser}>`,
      to: recipients.join(', '),
      subject,
      html: htmlContent,
    })

    return NextResponse.json({ success: true, provider: 'gmail' })
  } catch (error: any) {
    console.error('Erro no envio de e-mail:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
