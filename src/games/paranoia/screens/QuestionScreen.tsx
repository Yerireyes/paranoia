import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { CATEGORY_META } from '../categories'
import { ChoiceSeal, SEAL_DELAY_S } from '../components/ChoiceSeal'
import { GameHeader } from '../components/GameHeader'
import { HoldToReveal } from '../components/HoldToReveal'
import { useGameFeedback } from '../hooks'
import { findQuestion, useGameStore, usePrefsStore } from '../store'

/** Tiempo que se muestra el sello antes de pasar a la siguiente pantalla */
const SEAL_HOLD_MS = 1600

export function QuestionScreen() {
  const round = useGameStore((s) => s.round)
  const answer = useGameStore((s) => s.answer)
  const players = usePrefsStore((s) => s.players)
  const feedback = useGameFeedback()
  const reduceMotion = useReducedMotion()
  const [selected, setSelected] = useState<string | null>(null)
  const [seen, setSeen] = useState(false)
  const [sealing, setSealing] = useState(false)

  const question = findQuestion(round?.questionId)
  const candidates = players.filter((p) => p.id !== round?.askerId)
  const selectedName = candidates.find((p) => p.id === selected)?.name

  // Al confirmar: suena el golpe del sello y después se registra la respuesta
  useEffect(() => {
    if (!sealing || !selected) return
    const stamp = setTimeout(() => feedback('stamp'), reduceMotion ? 0 : SEAL_DELAY_S * 1000)
    const done = setTimeout(() => answer(selected), reduceMotion ? 400 : SEAL_HOLD_MS)
    return () => {
      clearTimeout(stamp)
      clearTimeout(done)
    }
  }, [sealing, selected, answer, feedback, reduceMotion])

  return (
    <div className="flex flex-1 flex-col">
      <AnimatePresence>
        {sealing && selectedName && <ChoiceSeal name={selectedName} />}
      </AnimatePresence>
      <GameHeader />

      <HoldToReveal
        onReveal={() => {
          setSeen(true)
          feedback('tap')
        }}
      >
        {question && (
          <span className="flex flex-col items-center gap-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold tracking-widest text-ink uppercase ${CATEGORY_META[question.category].bg}`}
            >
              {CATEGORY_META[question.category].label}
            </span>
            <span className="font-display text-2xl leading-snug font-bold text-bone sm:text-3xl">
              {question.text}
            </span>
          </span>
        )}
      </HoldToReveal>

      <h2 className="mt-8 mb-3 text-sm font-semibold tracking-wider text-mute uppercase">
        Tu respuesta
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {candidates.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={selected === p.id}
            disabled={!seen || sealing}
            onClick={() => {
              feedback('select')
              setSelected(p.id)
            }}
            className={`min-h-14 truncate rounded-2xl px-3 font-semibold transition disabled:opacity-40 ${
              selected === p.id ? 'bg-bone text-ink' : 'bg-ink-2 text-bone'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      {!seen && (
        <p className="mt-3 text-center text-sm text-mute">Primero lee la pregunta.</p>
      )}

      <div className="mt-auto pt-8">
        <Button
          block
          disabled={!selected || sealing}
          onClick={() => {
            if (!selected) return
            feedback('select')
            setSealing(true)
          }}
        >
          {selectedName ? `Elegir a ${selectedName}` : 'Elige a alguien'}
        </Button>
      </div>
    </div>
  )
}
