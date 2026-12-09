import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { CATEGORY_META } from '../categories'
import { GameHeader } from '../components/GameHeader'
import { HoldToReveal } from '../components/HoldToReveal'
import { useGameFeedback } from '../hooks'
import { findQuestion, useGameStore, usePrefsStore } from '../store'

export function QuestionScreen() {
  const round = useGameStore((s) => s.round)
  const answer = useGameStore((s) => s.answer)
  const players = usePrefsStore((s) => s.players)
  const feedback = useGameFeedback()
  const [selected, setSelected] = useState<string | null>(null)
  const [seen, setSeen] = useState(false)

  const question = findQuestion(round?.questionId)
  const candidates = players.filter((p) => p.id !== round?.askerId)
  const selectedName = candidates.find((p) => p.id === selected)?.name

  return (
    <div className="flex flex-1 flex-col">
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
            disabled={!seen}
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
          disabled={!selected}
          onClick={() => {
            if (!selected) return
            feedback('reveal')
            answer(selected)
          }}
        >
          {selectedName ? `Elegir a ${selectedName}` : 'Elige a alguien'}
        </Button>
      </div>
    </div>
  )
}
