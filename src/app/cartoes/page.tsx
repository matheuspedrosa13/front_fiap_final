'use client'
import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/api'
import type { Cartao } from '@/lib/types'
import { CreditCard, Plus } from 'lucide-react'

export default function Cartoes() {
  const [cartoes, setCartoes] = useState<Cartao[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ numeroParcial:'', bandeira:'', limite:'', fechamentoFatura:'', vencimentoFatura:'' })
  async function load(){ try { setCartoes(await api.get('/api/cartoes')) } catch{} }
  useEffect(()=>{ load() }, [])
  async function submit(e:React.FormEvent){ e.preventDefault(); await api.post('/api/cartoes', { id: crypto.randomUUID(), ...form }); setForm({ numeroParcial:'', bandeira:'', limite:'', fechamentoFatura:'', vencimentoFatura:'' }); setShowForm(false) }
  return (
    <Layout title="Seus Cartões" showBack>
      <div className="space-y-4">
        <div className="flex justify-between items-center"><h3 className="font-semibold">Cartões cadastrados</h3><Button size="sm" onClick={()=>setShowForm(true)}><Plus className="w-4 h-4 mr-1"/>Novo</Button></div>
        {showForm && (<Card><form onSubmit={submit} className="space-y-3"><Input placeholder="Número parcial (ex: **** 1234)" value={form.numeroParcial} onChange={(e)=>setForm({...form,numeroParcial:e.target.value})} required/><Input placeholder="Bandeira" value={form.bandeira} onChange={(e)=>setForm({...form,bandeira:e.target.value})} required/><Input placeholder="Limite" value={form.limite} onChange={(e)=>setForm({...form,limite:e.target.value})} required/><div className="grid grid-cols-2 gap-2"><div><label className="text-xs text-muted-foreground">Fechamento</label><Input type="date" value={form.fechamentoFatura} onChange={(e)=>setForm({...form,fechamentoFatura:e.target.value})} required/></div><div><label className="text-xs text-muted-foreground">Vencimento</label><Input type="date" value={form.vencimentoFatura} onChange={(e)=>setForm({...form,vencimentoFatura:e.target.value})} required/></div></div><div className="flex gap-2"><Button type="submit" className="flex-1">Adicionar</Button><Button type="button" variant="outline" onClick={()=>setShowForm(false)}>Cancelar</Button></div></form></Card>)}
        {cartoes.length===0 ? (<Card className="text-center py-8"><CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-3"/><p className="text-muted-foreground">Nenhum cartão cadastrado ainda</p></Card>) : (cartoes.map(c => (<Card key={c.id}><div className="flex items-start gap-3"><div className="p-2 bg-primary/10 rounded-lg"><CreditCard className="w-5 h-5 text-primary"/></div><div className="flex-1"><p className="font-medium">{c.bandeira}</p><p className="text-sm text-muted-foreground">{c.numeroParcial}</p><p className="text-xs text-muted-foreground mt-1">Limite: R$ {c.limite}</p></div></div></Card>)))}
      </div>
    </Layout>
  )
}
