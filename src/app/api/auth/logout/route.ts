import { NextResponse } from 'next/server'
export async function POST() {
  const resp = NextResponse.json({ ok: true })
  resp.cookies.set('cs_token', '', { expires: new Date(0), path: '/' })
  resp.cookies.set('cs_user', '', { expires: new Date(0), path: '/' })
  return resp
}
