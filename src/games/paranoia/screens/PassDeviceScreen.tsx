import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { GameHeader } from '../components/GameHeader'
import { PlayerReel } from '../components/PlayerReel'
import { useGameFeedback } from '../hooks'
import { findPlayer, useGameStore, usePrefsStore } from '../store'

/**
 * Elige al jugador con una tragamonedas y luego hace de pantalla
 * anti-mirones: indica a quién pasar el móvil antes de ver nada.
 */
export function PassDeviceScreen() {
  const round = useGameStore((s) => s.round)
  const showQuestion = useGameStore((s) => s.showQuestion)
  const players = usePrefsStore((s) => s.players)
  const feedback = useGameFeedback()
  const [chosen, setChosen] = useState(false)
  const asker = findPlayer(round?.askerId)

  if (!round || !asker) return null

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="h-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={chosen ? 'chosen' : 'spinning'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-sm font-semibold tracking-[0.25em] text-mute uppercase"
            >
              {chosen ? 'Pasa el móvil a' : 'Le toca a…'}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="my-4 w-full">
          <PlayerReel
            players={players}
            winnerId={asker.id}
            onTick={() => feedback('tick')}
            onDone={() => {
              setChosen(true)
              feedback('reveal')
            }}
          />
        </div>

        <motion.p
          className="h-6 max-w-xs text-sm text-mute"
          initial={{ opacity: 0 }}
          animate={{ opacity: chosen ? 1 : 0 }}
        >
          Que nadie más mire la pantalla.
        </motion.p>
      </div>

      <Button
        block
        disabled={!chosen}
        onClick={() => {
          feedback('tap')
          showQuestion()
        }}
      >
        {chosen ? `Soy ${asker.name}` : 'Eligiendo…'}
      </Button>
    </div>
  )
}
