import type { ReactNode } from 'react'

interface ScreenHeaderProps {
  onBack?: () => void
  backLabel?: string
  right?: ReactNode
  children?: ReactNode
}

export function ScreenHeader({
  onBack,
  backLabel = 'Atrás',
  right,
  children,
}: ScreenHeaderProps) {
  return (
    <header className="mb-6 flex min-h-12 items-center justify-between gap-3">
      <div className="min-w-12">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 flex h-12 items-center gap-1 rounded-xl px-2 text-mute transition hover:text-bone"
          >
            <span aria-hidden className="text-xl">←</span>
            <span className="text-sm font-medium">{backLabel}</span>
          </button>
        )}
      </div>
      <div className="flex-1 text-center text-sm font-medium text-mute">{children}</div>
      <div className="flex min-w-12 justify-end">{right}</div>
    </header>
  )
}
