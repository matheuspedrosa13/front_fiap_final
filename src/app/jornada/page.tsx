'use client'
import Layout from '@/components/Layout'
import { Card } from '@/components/Card'
import { Button } from '@/components/ui/button'
import { LineChart } from '@/components/charts/LineChart'
import { useEffect, useState } from 'react'
import { api } from '@/lib/api'

export default function Jornada() {
  const [data, setData] = useState<number[]>([500,650,720,580,900,750,820])
  const [juros, setJuros] = useState<number>(0)
  useEffect(()=>{
    api.get<any[]>('/api/transacoes').then(list => {
      if (!Array.isArray(list) || list.length===0) return
      const arr = list.slice(0, 12).map(t => Number(t.valor)||0)
      setData(arr)
      const total = arr.reduce((s,v)=>s+v,0)
      setJuros(Math.round(total*0.03*100)/100)
    }).catch(()=>{})
  },[])
  return (
    <Layout title="Sua jornada financeira" showBack>
      <div className="space-y-4">
        <Card><h3 className="text-sm font-medium text-muted-foreground mb-3">Evolução dos gastos</h3><LineChart data={data} height={150}/></Card>
        <Card><h3 className="text-lg font-semibold mb-2">Juros evitados este mês</h3><p className="text-3xl font-bold text-primary">R$ {juros.toFixed(2)}</p></Card>
        <div><h3 className="text-lg font-semibold mb-3">Conquistas</h3><div className="space-y-2">{['3 meses sem atrasos','Meta batida em Abril','Economia de R$ 500 no trimestre'].map((c,i)=>(<Card key={i}><p className="text-sm">{c}</p></Card>))}</div></div>
        <Button className="w-full" onClick={()=>alert('Funcionalidade de metas em breve!')}>Criar nova meta</Button>
      </div>
    </Layout>
  )
}
