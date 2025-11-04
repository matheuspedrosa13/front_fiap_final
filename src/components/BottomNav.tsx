'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Bell, TrendingUp, User } from 'lucide-react'
const items = [ { href:'/', label:'Home', icon:Home }, { href:'/alertas', label:'Alertas', icon:Bell }, { href:'/jornada', label:'Jornada', icon:TrendingUp }, { href:'/perfil', label:'Perfil', icon:User } ]
export function BottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="max-w-sm mx-auto flex items-center justify-around py-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
              <Icon className="w-5 h-5" /><span className="text-xs font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
