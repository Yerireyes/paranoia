import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { ScreenHeader } from '../../../shared/components/ScreenHeader'
import { Toggle } from '../../../shared/components/Toggle'
import { CATEGORY_META, REVEAL_META } from '../categories'
import { filterPool } from '../engine'
import { useGameFeedback } from '../hooks'
import { getAllQuestions, useGameStore, usePrefsStore, type StartError } from '../store'
import { CATEGORIES, type RevealMode } from '../types'

const START_ERRORS: Record<StartError, string> = {
  notEnoughPlayers: 'Necesitas al menos 3 jugadores.',
  noQuestions: 'No hay preguntas en las categorías elegidas.',
}

export function SettingsScreen() {
  const settings = usePrefsStore((s) => s.settings)
  const customQuestions = usePrefsStore((s) => s.customQuestions)
  const toggleCategory = usePrefsStore((s) => s.toggleCategory)
  const setRevealMode = usePrefsStore((s) => s.setRevealMode)
  const toggleAnnounceAnimation = usePrefsStore((s) => s.toggleAnnounceAnimation)
  const toggleSound = usePrefsStore((s) => s.toggleSound)
  const toggleVibration = usePrefsStore((s) => s.toggleVibration)
  const goTo = useGameStore((s) => s.goTo)
  const startGame = useGameStore((s) => s.startGame)
  const feedback = useGameFeedback()
  const [error, setError] = useState<StartError | null>(null)

  const all = getAllQuestions(customQuestions)
  const available = filterPool(all, settings.categories).length

  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader onBack={() => goTo('players')} />

      <h1 className="font-display text-4xl font-extrabold">Ajustes</h1>

      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold tracking-wider text-mute uppercase">
          Categorías
        </h2>
        <div className="grid gap-2">
          {CATEGORIES.map((c) => {
            const meta = CATEGORY_META[c]
            const active = settings.categories.includes(c)
            const count = all.filter((q) => q.category === c).length
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  feedback('select')
                  toggleCategory(c)
                  setError(null)
                }}
                className={`flex min-h-16 items-center justify-between rounded-2xl border-2 px-4 text-left transition ${
                  active ? `${meta.border} bg-ink-2` : 'border-ink-3 bg-transparent opacity-60'
                }`}
              >
                <span>
                  <span className={`block font-display text-xl font-bold ${meta.text}`}>
                    {meta.label}
                  </span>
                  <span className="block text-sm text-mute">{meta.description}</span>
                </span>
                <span className="text-sm text-mute">{count}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold tracking-wider text-mute uppercase">
          ¿Se revela la pregunta?
        </h2>
        <div className="grid grid-cols-3 gap-2" role="radiogroup">
          {(Object.keys(REVEAL_META) as RevealMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={settings.revealMode === mode}
              onClick={() => {
                feedback('select')
                setRevealMode(mode)
              }}
              className={`min-h-12 rounded-2xl font-semibold transition ${
                settings.revealMode === mode ? 'bg-bone text-ink' : 'bg-ink-2 text-mute'
              }`}
            >
              {REVEAL_META[mode].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-mute">{REVEAL_META[settings.revealMode].description}</p>
      </section>

      <section className="mt-8 grid gap-2">
        <Toggle
          label="Suspense al revelar"
          description="Desactívalo si el elegido se dice en voz alta"
          checked={settings.announceAnimation}
          onChange={toggleAnnounceAnimation}
        />
        <Toggle label="Sonido" checked={settings.sound} onChange={toggleSound} />
        <Toggle
          label="Vibración"
          description="No disponible en iPhone"
          checked={settings.vibration}
          onChange={toggleVibration}
        />
      </section>

      <div className="mt-auto pt-8">
        <p role="alert" className="mb-2 min-h-5 text-center text-sm text-blood">
          {error && START_ERRORS[error]}
        </p>
        <Button
          block
          disabled={available === 0}
          onClick={() => {
            feedback('reveal')
            setError(startGame())
          }}
        >
          {available === 0 ? 'Elige al menos una categoría' : 'Empezar partida'}
        </Button>
      </div>
    </div>
  )
}
