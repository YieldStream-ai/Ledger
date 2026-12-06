import { clsx } from 'clsx'
import { SmartLink } from './SmartLink'


const base =
  'inline-flex items-center justify-center gap-1.5 font-medium transition-colors duration-150 rounded-[var(--radius-sm)] whitespace-nowrap'

const variants = {
  primary: 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]',
  secondary:
    'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-sunken)]',
  ghost: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-wash)]',
  /* For dark backgrounds */
  inverse: 'bg-white text-[var(--text-primary)] hover:bg-[#e5e7eb]',
  inverseOutline: 'border border-white/30 text-white hover:bg-white/10',
  inverseGhost: 'text-[#d1d5db] hover:text-white hover:bg-white/10',
}

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-[0.9375rem]',
}

interface ButtonProps {
  children: React.ReactNode
  variant?: keyof typeof variants
  size?: 'sm' | 'md' | 'lg'
  href?: string
  className?: string
  onClick?: () => void
}

export function Button({ children, variant = 'primary', size = 'md', href, className, onClick }: ButtonProps) {
  const classes = clsx(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <SmartLink href={href} className={classes} onClick={onClick}>
        {children}
      </SmartLink>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
