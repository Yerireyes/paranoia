import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

/**
 * Contenedor de la app: ocupa toda la pantalla en móvil y en escritorio
 * se centra en una columna estrecha sobre un fondo decorativo.
 */
export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-dvh w-full bg-ink md:bg-[radial-gradient(ellipse_at_top,#2a1220_0%,#0b0a10_60%)] md:py-8">
      <main className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-ink px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] md:min-h-[calc(100dvh-4rem)] md:rounded-3xl md:border md:border-ink-3 md:shadow-2xl">
        {children}
      </main>
    </div>
  )
}
