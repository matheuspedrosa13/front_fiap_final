'use client'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import { api } from '@/lib/api'
import { CreditCard, Building2, LogOut, User } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Perfil() {
  const [user, setUser] = useState<{nome:string;email:string}|null>(null)
  const router = useRouter()
  useEffect(()=>{ api.get('/api/auth/me').then(setUser).catch(()=>{}) },[])
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); router.replace('/login') }
  return (
    <Layout title="Perfil">
      <div className="space-y-4">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"><User className="w-8 h-8 text-primary-foreground" /></div>
            <div><h3 className="font-semibold text-lg">{user?.nome || 'Usuário'}</h3><p className="text-sm text-muted-foreground">{user?.email || 'usuario@email.com'}</p></div>
          </div>
        </Card>
        <div className="space-y-2">
          <a href="/cartoes" className="w-full block"><Card className="hover:bg-secondary transition-colors cursor-pointer"><div className="flex items-center gap-3"><div className="p-2 bg-primary/10 rounded-lg"><CreditCard className="w-5 h-5 text-primary" /></div><div className="flex-1 text-left"><p className="font-medium">Gerenciar Cartões</p><p className="text-xs text-muted-foreground">Visualizar e adicionar cartões</p></div></div></Card></a>
          <a href="/bancos" className="w-full block"><Card className="hover:bg-secondary transition-colors cursor-pointer"><div className="flex items-center gap-3"><div className="p-2 bg-primary/10 rounded-lg"><Building2 className="w-5 h-5 text-primary" /></div><div className="flex-1 text-left"><p className="font-medium">Bancos</p><p className="text-xs text-muted-foreground">Gerenciar instituições bancárias</p></div></div></Card></a>
        </div>
        <Button variant="destructive" className="w-full flex items-center justify-center gap-2" onClick={logout}><LogOut className="w-4 h-4" /><span>Sair</span></Button>
      </div>
    </Layout>
  )
}
