'use client'
export function LineChart({ data, height=150 }: { data: number[]; height?: number }) {
  const w = 300, max = Math.max(...data, 1), step = w / (data.length - 1 || 1)
  const points = data.map((v,i)=>`${i*step},${height - (v/max)*height}`).join(' ')
  return (<svg width="100%" height={height} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none"><polyline fill="none" stroke="#00d084" strokeWidth="2" points={points} /></svg>)
}
