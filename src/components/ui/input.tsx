import * as React from 'react'
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input({ className='', ...props }, ref) {
  return <input ref={ref} className={`w-full rounded-xl bg-secondary text-foreground border border-border px-3 py-2 outline-none focus:ring-2 focus:ring-primary ${className}`} {...props} />
})
