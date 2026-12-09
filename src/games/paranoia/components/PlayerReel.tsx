import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { buildReelSequence } from '../engine'
import type { Player } from '../types'

const ITEM_H = 88
const VISIBLE_ROWS = 3
const LENGTH = 28
const DURATION_S = 3.4

interface PlayerReelProps {
  players: readonly Player[]
  winnerId: string
  /** Se llama cada vez que un nombre pasa por el centro */
  onTick?: () => void
  /** Se llama cuando la tira se detiene en el ganador */
  onDone: () => void
}

/**
 * Tragamonedas vertical: los nombres pasan rápido, frenan poco a poco y
 * se detienen en el jugador elegido. Respeta "reducir movimiento".
 */
export function PlayerReel({ players, winnerId, onTick, onDone }: PlayerReelProps) {
  const reduceMotion = useReducedMotion()
  const [sequence] = useState(() =>
    buildReelSequence(
      players.map((p) => p.id),
      winnerId,
      reduceMotion ? 1 : LENGTH,
    ),
  )
  // Un nombre extra debajo del ganador para que la tira no termine en vacío
  const [trailing] = useState(() => {
    const others = players.filter((p) => p.id !== winnerId)
    return others.length > 0 ? others[Math.floor(Math.random() * others.length)].id : null
  })
  const [done, setDone] = useState(false)
  const names = new Map(players.map((p) => [p.id, p.name]))
  const last = sequence.length - 1

  // La fila central empieza en ITEM_H: el elemento i queda centrado con y = ITEM_H - i * ITEM_H
  const startY = ITEM_H
  const endY = ITEM_H - last * ITEM_H

  const y = useMotionValue(startY)
  const velocity = useVelocity(y)
  const blur = useTransform(velocity, (v) => `blur(${Math.min(Math.abs(v) / 900, 3)}px)`)

  const onTickRef = useRef(onTick)
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onTickRef.current = onTick
    onDoneRef.current = onDone
  })

  useEffect(() => {
    y.set(startY)
    let lastIndex = 0
    const unsubscribe = y.on('change', (value) => {
      const index = Math.round((startY - value) / ITEM_H)
      if (index !== lastIndex) {
        lastIndex = index
        onTickRef.current?.()
      }
    })
    const controls = animate(y, endY, {
      duration: last > 0 ? DURATION_S : 0,
      ease: [0.12, 0.85, 0.22, 1],
      onComplete: () => {
        setDone(true)
        onDoneRef.current()
      },
    })
    return () => {
      controls.stop()
      unsubscribe()
    }
  }, [y, startY, endY, last])

  return (
    <div className="relative w-full" style={{ height: ITEM_H * VISIBLE_ROWS }}>
      {/* Franja central que marca al elegido */}
      <div
        className={`pointer-events-none absolute inset-x-0 rounded-2xl border-y-2 transition-colors duration-500 ${
          done ? 'border-blood bg-blood/10' : 'border-ink-3 bg-ink-2/60'
        }`}
        style={{ top: ITEM_H, height: ITEM_H }}
      />
      <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)]">
        <motion.ul style={{ y, filter: blur }} className="absolute inset-x-0 top-0" aria-hidden>
          {(trailing ? [...sequence, trailing] : sequence).map((id, i) => (
            <li
              key={i}
              className="flex items-center justify-center px-4"
              style={{ height: ITEM_H }}
            >
              <motion.span
                className={`truncate font-display text-5xl font-extrabold ${
                  done && i === last ? 'text-blood' : 'text-bone'
                }`}
                animate={done && i === last ? { scale: [1, 1.18, 1] } : undefined}
                transition={{ duration: 0.45 }}
              >
                {names.get(id)}
              </motion.span>
            </li>
          ))}
        </motion.ul>
      </div>
      <p className="sr-only" aria-live="polite">
        {done ? `Le toca a ${names.get(winnerId)}` : 'Eligiendo jugador…'}
      </p>
    </div>
  )
}
