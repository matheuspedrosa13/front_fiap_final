'use client'
type Slice = { value: number; label: string; color: string }
export function PieChart({ data, size=200 }: { data: Slice[]; size?: number }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1
  let cur = 0
  const r = size/2, c = r
  const mkPath = (v:number) => {
    const a = (v/total) * Math.PI * 2
    const x = c + r * Math.sin(cur + a)
    const y = c - r * Math.cos(cur + a)
    const large = a > Math.PI ? 1 : 0
    const d = `M ${c} ${c} L ${c + r*Math.sin(cur)} ${c - r*Math.cos(cur)} A ${r} ${r} 0 ${large} 1 ${x} ${y} Z`
    cur += a; return d
  }
  cur = 0
  return (<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>{data.map((d,i) => <path key={i} d={mkPath(d.value)} fill={d.color} opacity="0.9" />)}</svg>)
}
