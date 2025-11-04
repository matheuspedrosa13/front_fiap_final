import { cookies } from 'next/headers'
export async function GET() {
  const c = await cookies()
  const raw = c.get('cs_user')?.value
  if (!raw) return new Response('Unauthorized', { status: 401 })
  try { return new Response(raw, { status: 200, headers: { 'content-type':'application/json' } }) }
  catch { return new Response('Unauthorized', { status: 401 }) }
}
