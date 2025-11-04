'use client'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
export function Header({ title, showBack=false }: { title: string; showBack?: boolean }) {
  const router = useRouter()
  return (
    <header className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (<button onClick={() => router.back()} className="p-1.5 rounded-lg hover:bg-secondary" aria-label="Voltar"><ArrowLeft className="w-5 h-5 text-primary" /></button>)}
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>
      <img src="/logo.svg" alt="logo" className="w-8 h-8"/>
    </header>
  )
}
