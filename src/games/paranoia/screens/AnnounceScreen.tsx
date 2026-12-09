import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { GameHeader } from '../components/GameHeader'
import { useGameFeedback } from '../hooks'
import { findPlayer, useGameStore, usePrefsStore } from '../store'

/**
 * Primero pide devolver el móvil al grupo (la pregunta ya no está en
 * pantalla) y después anuncia a quién se eligió.
 */
export function AnnounceScreen() {
  const round = useGameStore((s) => s.round)
  const continueAfterAnnounce = useGameStore((s) => s.continueAfterAnnounce)
  const revealMode = usePrefsStore((s) => s.settings.revealMode)
  const feedback = useGameFeedback()
  const [shown, setShown] = useState(false)

  const asker = findPlayer(round?.askerId)
  const chosen = findPlayer(round?.answerId)

  if (!shown) {
    return (
      <div className="flex flex-1 flex-col">
        <GameHeader />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="text-6xl" aria-hidden>🔄</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold">
            Devuelve el móvil al grupo
          </h1>
          <p className="mt-3 text-mute">Que todos miren la pantalla.</p>
        </div>
        <Button
          block
          onClick={() => {
            feedback('reveal')
            setShown(true)
          }}
        >
          Ver la respuesta
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-xl text-mute">
          <span className="font-semibold text-bone">{asker?.name}</span> ha elegido a
        </p>
        <motion.h1
          initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          className="mt-3 font-display text-7xl font-extrabold break-words text-blood"
        >
          {chosen?.name}
        </motion.h1>
        <p className="mt-6 text-mute">¿Qué le habrán preguntado?</p>
      </div>
      <Button
        block
        onClick={() => {
          feedback('tap')
          continueAfterAnnounce()
        }}
      >
        {revealMode === 'coin' ? `${chosen?.name}, lanza la moneda` : 'Continuar'}
      </Button>
    </div>
  )
}
