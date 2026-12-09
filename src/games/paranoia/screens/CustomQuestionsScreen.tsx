import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { Button } from '../../../shared/components/Button'
import { ScreenHeader } from '../../../shared/components/ScreenHeader'
import { CATEGORY_META } from '../categories'
import { MAX_QUESTION_LENGTH } from '../engine'
import { useGameFeedback } from '../hooks'
import { useGameStore, usePrefsStore } from '../store'
import { CATEGORIES, type Category } from '../types'

/** Preguntas propias del grupo, guardadas solo en este navegador. */
export function CustomQuestionsScreen() {
  const questions = usePrefsStore((s) => s.customQuestions)
  const addCustomQuestion = usePrefsStore((s) => s.addCustomQuestion)
  const removeCustomQuestion = usePrefsStore((s) => s.removeCustomQuestion)
  const goTo = useGameStore((s) => s.goTo)
  const feedback = useGameFeedback()

  const [text, setText] = useState('')
  const [category, setCategory] = useState<Category>('fun')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    let value = text.trim()
    if (!value) return
    // Añade los signos de interrogación si faltan
    if (!value.startsWith('¿')) value = `¿${value}`
    if (!value.endsWith('?')) value = `${value}?`
    if (addCustomQuestion(value, category)) {
      feedback('select')
      setText('')
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader onBack={() => goTo('home')} />

      <h1 className="font-display text-4xl font-extrabold">Preguntas propias</h1>
      <p className="mt-1 text-mute">
        Se mezclan con las del juego. Se guardan solo en este dispositivo.
      </p>

      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Categoría">
          {CATEGORIES.map((c) => {
            const meta = CATEGORY_META[c]
            const active = category === c
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setCategory(c)}
                className={`min-h-12 rounded-2xl border-2 font-display font-bold transition ${
                  active ? `${meta.border} ${meta.text} bg-ink-2` : 'border-ink-3 text-mute'
                }`}
              >
                {meta.label}
              </button>
            )
          })}
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_QUESTION_LENGTH - 2}
          rows={3}
          placeholder="¿Quién…?"
          aria-label="Texto de la pregunta"
          className="resize-none rounded-2xl border border-ink-3 bg-ink-2 p-4 text-lg outline-none placeholder:text-mute focus:border-blood"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-mute">
            {text.length}/{MAX_QUESTION_LENGTH - 2}
          </span>
          <Button type="submit" disabled={!text.trim()}>
            Añadir
          </Button>
        </div>
      </form>

      <h2 className="mt-8 mb-3 text-sm font-semibold tracking-wider text-mute uppercase">
        Vuestras preguntas ({questions.length})
      </h2>
      {questions.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-ink-3 p-6 text-center text-mute">
          Todavía no habéis añadido ninguna. Las que escribáis aquí saldrán en la
          partida si su categoría está activa.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {[...questions].reverse().map((q) => {
              const meta = CATEGORY_META[q.category]
              return (
                <motion.li
                  key={q.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  className="flex items-start gap-3 rounded-2xl bg-ink-2 p-4"
                >
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${meta.bg}`} />
                  <span className="flex-1 leading-snug">{q.text}</span>
                  <button
                    type="button"
                    onClick={() => removeCustomQuestion(q.id)}
                    aria-label="Borrar pregunta"
                    className="-m-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-mute hover:bg-ink-3 hover:text-bone"
                  >
                    ✕
                  </button>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
