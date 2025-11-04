import * as React from 'react'
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'destructive'; size?: 'sm' | 'md' }
export const Button: React.FC<ButtonProps> = ({ className='', variant='default', size='md', ...props }) => {
  const base = 'rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = { default:'bg-primary text-primary-foreground hover:opacity-90', outline:'bg-transparent border border-border text-foreground hover:bg-secondary', destructive:'bg-red-600 text-white hover:bg-red-500' } as const
  const sizes = { sm:'px-3 py-2 text-sm', md:'px-4 py-2' } as const
  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
}
