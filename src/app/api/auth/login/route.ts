import { NextResponse } from 'next/server'
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'
export async function POST(request: Request) {
  const { email, senha } = await request.json()
  const res = await fetch(`${API_BASE}/users`, { cache: 'no-store' })
  if (!res.ok) return new Response('Falha ao consultar usuários', { status: 502 })
  const users = await res.json()
  const user = (users || []).find((u: any) => (u.email||'').toLowerCase() === String(email||'').toLowerCase() && String(u.senha||'') === String(senha||''))
  if (!user) return new Response('Credenciais inválidas', { status: 401 })
  const token = `token_${Date.now()}`
  const resp = NextResponse.json({ ok: true })
  resp.cookies.set('cs_token', token, { httpOnly: true, path: '/' })
  resp.cookies.set('cs_user', JSON.stringify({ id: user.id, nome: user.nome, email: user.email }), { httpOnly: false, path: '/' })
  return resp
}
