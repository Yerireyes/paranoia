import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { buildReelSequence } from '../engine'
import type { Player } from '../types'

const STEPS = 16
const FIRST_STEP_MS = 60
const SLOWDOWN = 1.12
const HOLD_MS = 700

interface NameSpotlightProps {
  candidates: readonly Player[]
  chosenId: string
  onTick?: () => void
  /** Se llama un momento después de que la luz se detiene en el elegido */
  onDone: () => void
}

/**
 * Una luz roja salta entre los nombres, cada vez más lenta, hasta
 * detenerse en el jugador elegido. Crea suspense antes del anuncio.
 */
export function NameSpotlight({ candidates, chosenId, onTick, onDone }: NameSpotlightProps) {
  const reduceMotion = useReducedMotion()
  const [sequence] = useState(() =>
    buildReelSequence(
      candidates.map((p) => p.id),
      chosenId,
      reduceMotion ? 1 : STEPS,
    ),
  )
  const [active, setActive] = useState(sequence[0])
  const [landed, setLanded] = useState(false)

  const onTickRef = useRef(onTick)
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onTickRef.current = onTick
    onDoneRef.current = onDone
  })

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    let elapsed = 0
    sequence.forEach((id, i) => {
      if (i > 0) elapsed += FIRST_STEP_MS * SLOWDOWN ** i
      timers.push(
        setTimeout(() => {
          setActive(id)
          onTickRef.current?.()
          if (i === sequence.length - 1) setLanded(true)
        }, elapsed),
      )
    })
    timers.push(setTimeout(() => onDoneRef.current(), elapsed + HOLD_MS))
    return () => timers.forEach(clearTimeout)
  }, [sequence])

  return (
    <ul className="grid w-full grid-cols-2 gap-2" aria-hidden>
      {candidates.map((p) => {
        const isActive = p.id === active
        return (
          <li
            key={p.id}
            className="relative flex min-h-14 items-center justify-center rounded-2xl bg-ink-2 px-3"
          >
            {isActive && (
              <motion.span
                layoutId="spotlight"
                className={`absolute inset-0 rounded-2xl ${landed ? 'bg-blood' : 'bg-blood/80'}`}
                transition={{ type: 'spring', stiffness: 900, damping: 50 }}
              />
            )}
            <motion.span
              className={`relative truncate font-semibold ${isActive ? 'text-ink' : 'text-bone'}`}
              animate={landed && isActive ? { scale: [1, 1.25, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              {p.name}
            </motion.span>
          </li>
        )
      })}
    </ul>
  )
}
