import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { Coin } from '../components/Coin'
import { GameHeader } from '../components/GameHeader'
import { useGameFeedback } from '../hooks'
import { findPlayer, useGameStore } from '../store'

export function CoinFlipScreen() {
  const round = useGameStore((s) => s.round)
  const flip = useGameStore((s) => s.flip)
  const goTo = useGameStore((s) => s.goTo)
  const feedback = useGameFeedback()
  // Si se recarga con la moneda ya lanzada, se muestra el resultado directamente
  const [landed, setLanded] = useState(Boolean(round?.coin))

  const chosen = findPlayer(round?.answerId)
  const coin = round?.coin

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="mb-10 text-lg text-mute">
          <span className="font-semibold text-bone">{chosen?.name}</span>
          {coin ? ' ha lanzado la moneda' : ', lanza la moneda'}
        </p>

        <button
          type="button"
          disabled={Boolean(coin)}
          onClick={() => {
            feedback('flip')
            flip()
          }}
          aria-label="Lanzar la moneda"
          className="rounded-full disabled:cursor-default"
        >
          <Coin
            result={coin}
            onLanded={() => {
              setLanded(true)
              feedback(useGameStore.getState().round?.coin ?? 'tails')
            }}
          />
        </button>

        <div className="mt-10 min-h-20">
          {!coin && <p className="text-mute">Toca la moneda</p>}
          {coin && landed && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p
                className={`font-display text-3xl font-extrabold ${coin === 'heads' ? 'text-fun' : 'text-bone'}`}
              >
                {coin === 'heads' ? '¡Cara! Se revela' : 'Cruz. Queda en secreto'}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <Button block disabled={!coin || !landed} onClick={() => goTo('reveal')}>
        {coin === 'heads' ? 'Ver la pregunta' : 'Continuar'}
      </Button>
    </div>
  )
}
