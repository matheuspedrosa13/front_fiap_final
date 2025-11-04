import { ReactNode } from 'react'
export function Card({ children, className='' }: { children: ReactNode; className?: string }) {
  return <div className={`bg-card rounded-xl shadow-sm border border-border p-4 ${className}`}>{children}</div>
}
