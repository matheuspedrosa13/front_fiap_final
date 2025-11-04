'use client'
import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { PieChart } from '@/components/charts/PieChart'
import { api } from '@/lib/api'

export default function HomePage() {
  const [nome, setNome] = useState<string>('')
  const [pie, setPie] = useState<{value:number; label:string; color:string}[]>([
    { value: 25, label: 'Alimentação', color: '#34C759' },
    { value: 25, label: 'Transporte', color: '#5AC8FA' },
    { value: 20, label: 'Lazer', color: '#FF9500' },
    { value: 30, label: 'Outros', color: '#4A5568' },
  ])
  useEffect(()=>{
    api.get<{id:string;nome:string;email:string}>('/api/auth/me').then(u=> setNome(u?.nome || '')).catch(()=>setNome(''))
    api.get<any[]>('/api/transacoes').then(list => {
      if (!Array.isArray(list) || list.length===0) return
      const map = new Map<string, number>()
      for (const t of list) { const c = t.categoria || 'Outros'; map.set(c, (map.get(c) || 0) + (Number(t.valor)||0)) }
      const total = [...map.values()].reduce((s,v)=>s+v,0) || 1
      const colors = ['#34C759','#5AC8FA','#FF9500','#4A5568','#00d084','#a3e635']
      const data = [...map.entries()].slice(0,6).map(([label,val],i)=>({ label, value: Math.round((val/total)*100), color: colors[i%colors.length]}))
      if (data.length) setPie(data)
    }).catch(()=>{})
  },[])
  return (
    <Layout title={`Olá, ${nome || '[nome]'}! Aqui está sua visão geral`}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <Card><p className="text-sm text-muted-foreground mb-1">Limite disponível</p><p className="text-2xl font-bold text-foreground">R$ 2.000</p></Card>
          <Card><p className="text-sm text-muted-foreground mb-1">Fatura atual</p><p className="text-2xl font-bold text-foreground">R$ 600</p></Card>
          <Card><p className="text-sm text-muted-foreground mb-1">Previsão de gastos</p><p className="text-2xl font-bold text-foreground">R$ 1.200</p></Card>
        </div>
        <Card><h3 className="text-lg font-semibold mb-4">Gastos por categoria</h3><div className="flex justify-center"><PieChart data={pie} size={200} /></div></Card>
      </div>
    </Layout>
  )
}
