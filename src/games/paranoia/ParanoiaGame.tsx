import { AnimatePresence, motion } from 'framer-motion'
import type { ComponentType } from 'react'
import { useGameStore } from './store'
import type { Phase } from './types'
import { AnnounceScreen } from './screens/AnnounceScreen'
import { CoinFlipScreen } from './screens/CoinFlipScreen'
import { CustomQuestionsScreen } from './screens/CustomQuestionsScreen'
import { HomeScreen } from './screens/HomeScreen'
import { PassDeviceScreen } from './screens/PassDeviceScreen'
import { PlayersScreen } from './screens/PlayersScreen'
import { QuestionScreen } from './screens/QuestionScreen'
import { RevealScreen } from './screens/RevealScreen'
import { SettingsScreen } from './screens/SettingsScreen'

/**
 * Máquina de estados del juego: cada fase es una pantalla. No se usa un
 * router para que el botón "atrás" del navegador no deje ver la pregunta.
 */
const SCREENS: Record<Phase, ComponentType> = {
  home: HomeScreen,
  players: PlayersScreen,
  settings: SettingsScreen,
  customQuestions: CustomQuestionsScreen,
  pass: PassDeviceScreen,
  question: QuestionScreen,
  announce: AnnounceScreen,
  coin: CoinFlipScreen,
  reveal: RevealScreen,
}

export function ParanoiaGame() {
  const phase = useGameStore((s) => s.phase)
  const round = useGameStore((s) => s.round)
  const Screen = SCREENS[phase]

  // Las fases de juego necesitan una ronda; si no la hay, se vuelve al inicio
  const inGame = phase === 'pass' || phase === 'question' || phase === 'announce' || phase === 'coin' || phase === 'reveal'
  const Current = inGame && !round ? HomeScreen : Screen

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${phase}-${round?.number ?? 0}`}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.2 }}
        className="flex flex-1 flex-col"
      >
        <Current />
      </motion.div>
    </AnimatePresence>
  )
}
