const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080'
export async function proxy(request: Request, path: string) {
  const url = `${API_BASE}${path}`
  const headers = new Headers(request.headers)
  headers.set('content-type', 'application/json')
  const init: RequestInit = {
    method: request.method,
    headers,
    body: ['GET','HEAD'].includes(request.method) ? undefined : await request.text(),
    cache: 'no-store'
  }
  const res = await fetch(url, init)
  const text = await res.text()
  return new Response(text, { status: res.status, headers: { 'content-type': res.headers.get('content-type') || 'application/json' } })
}
