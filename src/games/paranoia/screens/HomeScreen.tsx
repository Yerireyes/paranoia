import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { Eye } from '../components/Eye'
import { RulesSheet } from '../components/RulesSheet'
import { useGameFeedback } from '../hooks'
import { useGameStore } from '../store'

/** Frases que van rotando bajo el título para crear intriga. */
const WHISPERS = [
  '¿Qué habrán dicho de ti?',
  'Alguien aquí sabe algo que tú no.',
  'Una pregunta. Un nombre. Ninguna explicación.',
  'Tranquilo… seguro no era sobre ti.',
  'No es paranoia si de verdad te nombraron.',
]

const WHISPER_MS = 3500

export function HomeScreen() {
  const goTo = useGameStore((s) => s.goTo)
  const feedback = useGameFeedback()
  const [whisper, setWhisper] = useState(0)
  const [rulesOpen, setRulesOpen] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setWhisper((i) => (i + 1) % WHISPERS.length), WHISPER_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute inset-0 -z-0 rounded-full bg-blood blur-3xl"
            animate={{ opacity: [0.15, 0.35, 0.15], scale: [0.8, 1.05, 0.8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative">
            <Eye size={170} />
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.3, 1] }}
          className="mt-8 font-display text-7xl font-extrabold tracking-tight sm:text-8xl"
        >
          Paranoia
        </motion.h1>

        <div className="mt-4 flex h-14 items-start justify-center px-2" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={whisper}
              initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.5 }}
              className="text-lg text-mute italic"
            >
              {WHISPERS[whisper]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          block
          className="shadow-[0_0_40px_-8px] shadow-blood"
          onClick={() => {
            feedback('tap')
            goTo('players')
          }}
        >
          Jugar
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            className="px-3 text-base"
            onClick={() => {
              feedback('tap')
              setRulesOpen(true)
            }}
          >
            Reglas
          </Button>
          <Button
            variant="secondary"
            className="px-3 text-base whitespace-nowrap"
            onClick={() => {
              feedback('tap')
              goTo('customQuestions')
            }}
          >
            Mis preguntas
          </Button>
        </div>
      </div>

      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  )
}
