export type Category = 'fun' | 'mean' | 'daring'

export const CATEGORIES: Category[] = ['fun', 'mean', 'daring']

export interface Question {
  id: string
  category: Category
  text: string
  /** true si la añadió el grupo (guardada en el navegador) */
  custom?: boolean
}

export interface Player {
  id: string
  name: string
}

/**
 * - coin: el jugador nombrado lanza una moneda; cara = se revela
 * - always: la pregunta se revela siempre
 * - never: la pregunta nunca se revela
 */
export type RevealMode = 'coin' | 'always' | 'never'

export type CoinSide = 'heads' | 'tails'

export interface Settings {
  categories: Category[]
  revealMode: RevealMode
  /** Suspense al revelar al elegido (pantalla de devolver el móvil + luz) */
  announceAnimation: boolean
  sound: boolean
  vibration: boolean
}

export type Phase =
  | 'home'
  | 'players'
  | 'settings'
  | 'customQuestions'
  | 'pass'
  | 'question'
  | 'announce'
  | 'coin'
  | 'reveal'

export interface Round {
  number: number
  askerId: string
  questionId: string
  answerId?: string
  coin?: CoinSide
  revealed?: boolean
}
