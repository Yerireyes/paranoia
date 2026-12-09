import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { Button } from '../../../shared/components/Button'
import { ScreenHeader } from '../../../shared/components/ScreenHeader'
import { MAX_NAME_LENGTH, MAX_PLAYERS, MIN_PLAYERS, type NameError } from '../engine'
import { useGameFeedback } from '../hooks'
import { useGameStore, usePrefsStore } from '../store'

const ERRORS: Record<NameError, string> = {
  empty: 'Escribe un nombre.',
  tooLong: `Máximo ${MAX_NAME_LENGTH} caracteres.`,
  duplicate: 'Ese nombre ya está en la lista.',
  full: `Máximo ${MAX_PLAYERS} jugadores.`,
}

export function PlayersScreen() {
  const players = usePrefsStore((s) => s.players)
  const addPlayer = usePrefsStore((s) => s.addPlayer)
  const removePlayer = usePrefsStore((s) => s.removePlayer)
  const clearPlayers = usePrefsStore((s) => s.clearPlayers)
  const goTo = useGameStore((s) => s.goTo)
  const feedback = useGameFeedback()

  const [name, setName] = useState('')
  const [error, setError] = useState<NameError | null>(null)

  const missing = Math.max(0, MIN_PLAYERS - players.length)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = addPlayer(name)
    setError(result)
    if (!result) {
      feedback('tap')
      setName('')
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader
        onBack={() => goTo('home')}
        right={
          players.length > 0 && (
            <button
              type="button"
              onClick={clearPlayers}
              className="h-12 px-2 text-sm text-mute hover:text-bone"
            >
              Borrar todos
            </button>
          )
        }
      />

      <h1 className="font-display text-4xl font-extrabold">¿Quién juega?</h1>
      <p className="mt-1 text-mute">Mínimo {MIN_PLAYERS} jugadores.</p>

      <form onSubmit={onSubmit} className="mt-6 flex gap-2">
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setError(null)
          }}
          maxLength={MAX_NAME_LENGTH + 5}
          placeholder="Nombre"
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          aria-label="Nombre del jugador"
          aria-invalid={error !== null}
          className="min-h-14 min-w-0 flex-1 rounded-2xl border border-ink-3 bg-ink-2 px-4 text-lg outline-none placeholder:text-mute focus:border-blood"
        />
        <Button type="submit" className="px-5" aria-label="Añadir jugador">
          +
        </Button>
      </form>
      <p role="alert" className="mt-2 min-h-5 text-sm text-blood">
        {error && ERRORS[error]}
      </p>

      <ul className="mt-2 flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {players.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-1 rounded-full bg-ink-2 py-1 pr-1 pl-4"
            >
              <span className="font-medium">{p.name}</span>
              <button
                type="button"
                onClick={() => removePlayer(p.id)}
                aria-label={`Quitar a ${p.name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full text-mute hover:bg-ink-3 hover:text-bone"
              >
                ✕
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="mt-auto pt-8">
        <Button
          block
          disabled={missing > 0}
          onClick={() => {
            feedback('tap')
            goTo('settings')
          }}
        >
          {missing > 0
            ? `Faltan ${missing} jugador${missing === 1 ? '' : 'es'}`
            : `Continuar con ${players.length}`}
        </Button>
      </div>
    </div>
  )
}
