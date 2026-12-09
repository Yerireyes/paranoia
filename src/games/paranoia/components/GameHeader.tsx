import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { useGameStore } from '../store'

/** Cabecera durante la partida: número de ronda y botón para salir. */
export function GameHeader() {
  const round = useGameStore((s) => s.round)
  const endGame = useGameStore((s) => s.endGame)
  const [confirming, setConfirming] = useState(false)

  return (
    <>
      <header className="mb-4 flex h-12 items-center justify-between">
        <span className="rounded-full bg-ink-2 px-3 py-1 text-sm font-medium text-mute">
          Ronda {round?.number ?? 1}
        </span>
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="flex h-12 items-center rounded-xl px-2 text-sm font-medium text-mute hover:text-bone"
        >
          Salir ✕
        </button>
      </header>

      {confirming && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-5 backdrop-blur-sm sm:items-center"
        >
          <div className="w-full max-w-sm rounded-3xl bg-ink-2 p-6">
            <h2 className="font-display text-2xl font-bold">¿Terminar la partida?</h2>
            <p className="mt-2 text-mute">Los jugadores y ajustes se mantienen.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button block onClick={endGame}>
                Terminar
              </Button>
              <Button block variant="secondary" onClick={() => setConfirming(false)}>
                Seguir jugando
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
