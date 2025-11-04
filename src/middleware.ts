import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const token = req.cookies.get('cs_token')?.value
  const isLogin = req.nextUrl.pathname.startsWith('/login')
  if (isLogin || req.nextUrl.pathname.startsWith('/api')) return NextResponse.next()
  if (!token) { const url = req.nextUrl.clone(); url.pathname = '/login'; return NextResponse.redirect(url) }
  return NextResponse.next()
}
export const config = { matcher: ['/((?!_next|favicon|logo|robots\.txt).*)'] }
