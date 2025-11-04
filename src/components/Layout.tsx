import { BottomNav } from './BottomNav'
import { Header } from './Header'
export default function LayoutShell({ title, showBack=false, children }:{ title: string; showBack?: boolean; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title={title} showBack={showBack} />
      <main className="max-w-sm mx-auto px-4 py-6">{children}</main>
      <BottomNav />
    </div>
  )
}
