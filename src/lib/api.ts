export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
const BASE = ''
async function request<T=any>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers||{}) },
    cache: 'no-store'
  })
  if (!res.ok) { throw new Error(`${res.status}`) }
  if (res.status === 204) return null as unknown as T
  return res.json() as Promise<T>
}
export const api = {
  get: <T=any>(path: string) => request<T>(path),
  post: <T=any>(path: string, body?: any) => request<T>(path, { method:'POST', body: JSON.stringify(body) }),
  put:  <T=any>(path: string, body?: any) => request<T>(path, { method:'PUT', body: JSON.stringify(body) }),
  del:  <T=any>(path: string) => request<T>(path, { method:'DELETE' }),
}
