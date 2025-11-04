'use client'
import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ProgressBar } from '@/components/ProgressBar'
import { api } from '@/lib/api'
import type { Alerta } from '@/lib/types'
import { Flame, Plus, Trash2, Edit2 } from 'lucide-react'

export default function Alertas() {
  const [alertas, setAlertas] = useState<Alerta[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ tipo:'', mensagem:'', envio:'' })
  async function load(){ try { setAlertas(await api.get('/api/alertas')) } catch {} }
  useEffect(()=>{ load() }, [])
  async function submit(e: React.FormEvent){ e.preventDefault(); if (editingId) await api.put(`/api/alertas/${editingId}`, form); else await api.post('/api/alertas', { id: crypto.randomUUID(), ...form }); setShowForm(false); setEditingId(null); setForm({tipo:'',mensagem:'',envio:''}); load() }
  async function edit(a: Alerta){ setEditingId(a.id); setForm({ tipo:a.tipo||'', mensagem:a.mensagem||'', envio: (a.envio||'').slice(0,10) }) ; setShowForm(true) }
  async function del(id:string){ await api.del(`/api/alertas/${id}`); load() }
  return (
    <Layout title="Seus alertas" showBack>
      <div className="space-y-4">
        <Card className="bg-orange-50/10 border-orange-200/20"><div className="flex items-start gap-3"><div className="p-2 bg-orange-100/20 rounded-lg"><Flame className="w-5 h-5 text-orange-400"/></div><div className="flex-1"><p className="text-sm font-medium text-orange-200 mb-1">Gastos fora do padrão em alimentação</p><p className="text-xs text-orange-300">R$ 30,00</p></div></div></Card>
        <Card><h3 className="font-semibold mb-3">Você está próximo do limite</h3><ProgressBar value={1800} max={2000} className="mb-4"/><div className="flex gap-2"><Button variant="outline" size="sm" className="flex-1">Ver detalhes</Button><Button variant="outline" size="sm" className="flex-1">Receber dicas</Button></div></Card>
        <div className="flex justify-between items-center"><h3 className="font-semibold">Seus alertas personalizados</h3><Button size="sm" onClick={()=>{ setShowForm(!showForm); setEditingId(null); setForm({tipo:'',mensagem:'',envio:''}) }}><Plus className="w-4 h-4 mr-1"/> Novo</Button></div>
        {showForm && (<Card><form onSubmit={submit} className="space-y-3"><Input placeholder="Tipo do alerta" value={form.tipo} onChange={(e)=>setForm({...form,tipo:e.target.value})} required/><Input placeholder="Mensagem" value={form.mensagem} onChange={(e)=>setForm({...form,mensagem:e.target.value})} required/><Input type="date" value={form.envio} onChange={(e)=>setForm({...form,envio:e.target.value})} required/><div className="flex gap-2"><Button type="submit" className="flex-1">{editingId ? 'Atualizar' : 'Criar'}</Button><Button type="button" variant="outline" onClick={()=>{ setShowForm(false); setEditingId(null); setForm({tipo:'',mensagem:'',envio:''}) }}>Cancelar</Button></div></form></Card>)}
        {alertas.map(a=> (<Card key={a.id}><div className="flex items-start justify-between"><div className="flex-1"><p className="font-medium text-sm">{a.tipo}</p><p className="text-xs text-muted-foreground mt-1">{a.mensagem}</p>{a.envio && <p className="text-xs text-muted-foreground mt-1">Envio: {new Date(a.envio).toLocaleDateString('pt-BR')}</p>}</div><div className="flex gap-2"><button onClick={()=>edit(a)} className="p-1.5 hover:bg-secondary rounded-lg"><Edit2 className="w-4 h-4 text-muted-foreground"/></button><button onClick={()=>del(a.id)} className="p-1.5 hover:bg-secondary rounded-lg"><Trash2 className="w-4 h-4 text-destructive"/></button></div></div></Card>))}
      </div>
    </Layout>
  )
}
