import { Button } from '../../../shared/components/Button'
import { GameHeader } from '../components/GameHeader'
import { useGameFeedback } from '../hooks'
import { findPlayer, useGameStore } from '../store'

/** Pantalla anti-mirones: indica a quién pasar el móvil antes de ver nada. */
export function PassDeviceScreen() {
  const round = useGameStore((s) => s.round)
  const showQuestion = useGameStore((s) => s.showQuestion)
  const feedback = useGameFeedback()
  const asker = findPlayer(round?.askerId)

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className="text-6xl" aria-hidden>📱</span>
        <p className="mt-6 text-lg text-mute">Pasa el móvil a</p>
        <h1 className="mt-1 font-display text-6xl font-extrabold break-words text-blood">
          {asker?.name}
        </h1>
        <p className="mt-6 max-w-xs text-sm text-mute">
          Que nadie más mire la pantalla.
        </p>
      </div>
      <Button
        block
        onClick={() => {
          feedback('tap')
          showQuestion()
        }}
      >
        Soy {asker?.name}
      </Button>
    </div>
  )
}
