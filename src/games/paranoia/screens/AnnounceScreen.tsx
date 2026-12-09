import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { GameHeader } from '../components/GameHeader'
import { NameSpotlight } from '../components/NameSpotlight'
import { useGameFeedback } from '../hooks'
import { findPlayer, useGameStore, usePrefsStore } from '../store'

type Stage = 'handoff' | 'scanning' | 'shown'

/**
 * 1. Pide devolver el móvil al grupo (la pregunta ya no está en pantalla).
 * 2. Una luz recorre los nombres hasta detenerse en el elegido.
 * 3. Anuncia a quién se eligió.
 * Si el ajuste "Suspense al revelar" está desactivado, empieza en el paso 3.
 */
export function AnnounceScreen() {
  const round = useGameStore((s) => s.round)
  const continueAfterAnnounce = useGameStore((s) => s.continueAfterAnnounce)
  const revealMode = usePrefsStore((s) => s.settings.revealMode)
  const announceAnimation = usePrefsStore((s) => s.settings.announceAnimation)
  const players = usePrefsStore((s) => s.players)
  const feedback = useGameFeedback()
  // Sin suspense (el elegido se dice en voz alta) se va directo al anuncio
  const [stage, setStage] = useState<Stage>(announceAnimation ? 'handoff' : 'shown')

  const asker = findPlayer(round?.askerId)
  const chosen = findPlayer(round?.answerId)
  const candidates = players.filter((p) => p.id !== round?.askerId)

  if (!asker || !chosen) return null

  if (stage === 'handoff') {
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
            feedback('tap')
            setStage('scanning')
          }}
        >
          Ver la respuesta
        </Button>
      </div>
    )
  }

  if (stage === 'scanning') {
    return (
      <div className="flex flex-1 flex-col">
        <GameHeader />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="mb-6 text-xl text-mute">
            <span className="font-semibold text-bone">{asker.name}</span> ha elegido a…
          </p>
          <NameSpotlight
            candidates={candidates}
            chosenId={chosen.id}
            onTick={() => feedback('tick')}
            onDone={() => {
              feedback('reveal')
              setStage('shown')
            }}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          Revelando a quién eligió {asker.name}…
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-xl text-mute">
          <span className="font-semibold text-bone">{asker.name}</span> ha elegido a
        </p>
        <motion.h1
          initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          className="mt-3 font-display text-7xl font-extrabold break-words text-blood"
        >
          {chosen.name}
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
        {revealMode === 'coin' ? `${chosen.name}, lanza la moneda` : 'Continuar'}
      </Button>
    </div>
  )
}
