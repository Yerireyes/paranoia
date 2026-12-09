import { motion } from 'framer-motion'
import { Button } from '../../../shared/components/Button'
import { CATEGORY_META } from '../categories'
import { GameHeader } from '../components/GameHeader'
import { useGameFeedback } from '../hooks'
import { findPlayer, findQuestion, useGameStore } from '../store'

export function RevealScreen() {
  const round = useGameStore((s) => s.round)
  const nextRound = useGameStore((s) => s.nextRound)
  const endGame = useGameStore((s) => s.endGame)
  const feedback = useGameFeedback()

  const question = findQuestion(round?.questionId)
  const asker = findPlayer(round?.askerId)
  const chosen = findPlayer(round?.answerId)
  const meta = question ? CATEGORY_META[question.category] : null

  return (
    <div className="flex flex-1 flex-col">
      <GameHeader />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        {round?.revealed && question && meta ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full rounded-3xl border-2 ${meta.border} bg-ink-2 p-6`}
          >
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold tracking-widest text-ink uppercase ${meta.bg}`}
            >
              {meta.label}
            </span>
            <p className="mt-4 text-sm text-mute">La pregunta era:</p>
            <p className="mt-2 font-display text-3xl leading-snug font-bold">{question.text}</p>
            <p className="mt-6 text-mute">
              {asker?.name} respondió{' '}
              <span className="font-semibold text-blood">{chosen?.name}</span>
            </p>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-7xl" aria-hidden>🤫</span>
            <h1 className="mt-6 font-display text-4xl font-extrabold">Queda en secreto</h1>
            <p className="mt-3 text-mute">
              Solo {asker?.name} sabe qué se preguntó sobre {chosen?.name}.
            </p>
          </motion.div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <Button
          block
          onClick={() => {
            feedback('tap')
            nextRound()
          }}
        >
          Siguiente ronda
        </Button>
        <Button block variant="ghost" onClick={endGame}>
          Terminar partida
        </Button>
      </div>
    </div>
  )
}
