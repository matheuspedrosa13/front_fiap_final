export function ProgressBar({ value, max, className='' }: { value: number; max: number; className?: string }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className={`w-full h-2 bg-secondary rounded-full overflow-hidden ${className}`}>
      <div className="h-full bg-muted-foreground rounded-full transition-all" style={{ width: `${pct}%` }} />
    </div>
  )
}
