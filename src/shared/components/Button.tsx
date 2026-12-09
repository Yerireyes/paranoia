import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  block?: boolean
}

const variants: Record<Variant, string> = {
  primary: 'bg-blood text-ink hover:brightness-110',
  secondary: 'bg-ink-3 text-bone hover:bg-ink-2 border border-ink-3',
  ghost: 'bg-transparent text-mute hover:text-bone',
}

export function Button({
  variant = 'primary',
  block = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`min-h-14 rounded-2xl px-6 font-display text-lg font-semibold transition active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 ${variants[variant]} ${block ? 'w-full' : ''} ${className}`}
      {...props}
    />
  )
}
