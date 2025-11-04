'use client'
import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/api'
import type { Banco } from '@/lib/types'
import { Building2, Plus } from 'lucide-react'

export default function Bancos() {
  const [bancos, setBancos] = useState<Banco[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ nome:'', codigo:'' })
  async function load(){ try{ setBancos(await api.get('/api/bancos')) } catch{} }
  useEffect(()=>{ load() }, [])
  async function submit(e:React.FormEvent){ e.preventDefault(); await api.post('/api/bancos', { id: crypto.randomUUID(), ...form }); setForm({nome:'',codigo:''}); setShowForm(false); load() }
  return (
    <Layout title="Bancos" showBack>
      <div className="space-y-4">
        <div className="flex justify-between items-center"><h3 className="font-semibold">Instituições bancárias</h3><Button size="sm" onClick={()=>setShowForm(!showForm)}><Plus className="w-4 h-4 mr-1"/>Novo</Button></div>
        {showForm && (<Card><form onSubmit={submit} className="space-y-3"><Input placeholder="Nome do banco" value={form.nome} onChange={(e)=>setForm({...form,nome:e.target.value})} required/><Input placeholder="Código do banco" value={form.codigo} onChange={(e)=>setForm({...form,codigo:e.target.value})} required/><div className="flex gap-2"><Button type="submit" className="flex-1">Adicionar</Button><Button type="button" variant="outline" onClick={()=>{ setShowForm(false); setForm({nome:'',codigo:''}) }}>Cancelar</Button></div></form></Card>)}
        {bancos.length === 0 ? (<Card className="text-center py-8"><Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3"/><p className="text-muted-foreground">Nenhum banco cadastrado ainda</p></Card>) : (bancos.map(b => (<Card key={b.id}><div className="flex items-start gap-3"><div className="p-2 bg-primary/10 rounded-lg"><Building2 className="w-5 h-5 text-primary"/></div><div className="flex-1"><p className="font-medium">{b.nome}</p><p className="text-sm text-muted-foreground">Código: {b.codigo}</p></div></div></Card>)))}
      </div>
    </Layout>
  )
}
