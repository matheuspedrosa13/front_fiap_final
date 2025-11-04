'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState<string | null>(null)
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, senha }) })
    if (res.ok) router.replace('/'); else setError(await res.text() || 'Credenciais inválidas')
  }
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex items-center gap-2 justify-center"><img src="/logo.svg" alt="logo" className="w-8 h-8"/><h1 className="text-2xl font-bold">Card<span className="text-primary">Sense</span></h1></div>
        <div className="bg-card rounded-xl shadow-sm border border-border p-6 space-y-4">
          <h2 className="text-xl font-semibold text-center">Entrar</h2>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            <Input type="password" placeholder="Senha" value={senha} onChange={(e)=>setSenha(e.target.value)} required />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button type="submit" className="w-full">Entrar</Button>
          </form>
        </div>
      </div>
    </div>
  )
}
