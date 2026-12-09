import { useState, type ReactNode } from 'react'

interface HoldToRevealProps {
  children: ReactNode
  onReveal?: () => void
}

/**
 * Muestra el contenido solo mientras se mantiene pulsado (o la barra
 * espaciadora en ordenador). Al soltar se vuelve a ocultar, para que
 * nadie pueda mirar de reojo.
 */
export function HoldToReveal({ children, onReveal }: HoldToRevealProps) {
  const [holding, setHolding] = useState(false)

  const start = () => {
    if (!holding) onReveal?.()
    setHolding(true)
  }
  const stop = () => setHolding(false)

  return (
    <button
      type="button"
      aria-label="Mantén pulsado para ver la pregunta"
      onPointerDown={(e) => {
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          /* algunos navegadores no permiten capturar este puntero */
        }
        start()
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          start()
        }
      }}
      onKeyUp={stop}
      onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative flex min-h-56 w-full touch-none select-none items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed p-6 text-center transition [-webkit-touch-callout:none] ${
        holding ? 'border-transparent bg-ink-2' : 'border-ink-3 bg-ink-2/50'
      }`}
    >
      {holding ? (
        children
      ) : (
        <span className="flex flex-col items-center gap-3 text-mute">
          <span className="text-5xl" aria-hidden>👆</span>
          <span className="font-display text-xl font-semibold text-bone">
            Mantén pulsado
          </span>
          <span className="text-sm">para ver la pregunta</span>
        </span>
      )}
    </button>
  )
}
