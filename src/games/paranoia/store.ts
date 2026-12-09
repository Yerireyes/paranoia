import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createId } from '../../shared/lib/random'
import { BASE_QUESTIONS } from './data/questions'
import {
  drawQuestion,
  filterPool,
  flipCoin,
  isRevealed,
  MAX_QUESTION_LENGTH,
  MIN_PLAYERS,
  nextTurn,
  normalizeName,
  validatePlayerName,
  type NameError,
} from './engine'
import type {
  Category,
  Phase,
  Player,
  Question,
  RevealMode,
  Round,
  Settings,
} from './types'

/* =====================================================================
 * Preferencias: se guardan en localStorage y sobreviven entre partidas
 * ===================================================================== */

interface PrefsState {
  players: Player[]
  settings: Settings
  customQuestions: Question[]

  addPlayer: (name: string) => NameError | null
  removePlayer: (id: string) => void
  clearPlayers: () => void

  toggleCategory: (category: Category) => void
  setRevealMode: (mode: RevealMode) => void
  toggleAnnounceAnimation: () => void
  toggleSound: () => void
  toggleVibration: () => void

  addCustomQuestion: (text: string, category: Category) => boolean
  removeCustomQuestion: (id: string) => void
}

export const DEFAULT_SETTINGS: Settings = {
  categories: ['fun', 'mean', 'daring'],
  revealMode: 'coin',
  announceAnimation: true,
  sound: true,
  vibration: true,
}

export const usePrefsStore = create<PrefsState>()(
  persist(
    (set, get) => ({
      players: [],
      settings: DEFAULT_SETTINGS,
      customQuestions: [],

      addPlayer: (name) => {
        const error = validatePlayerName(name, get().players)
        if (error) return error
        set((s) => ({
          players: [...s.players, { id: createId(), name: normalizeName(name) }],
        }))
        return null
      },
      removePlayer: (id) =>
        set((s) => ({ players: s.players.filter((p) => p.id !== id) })),
      clearPlayers: () => set({ players: [] }),

      toggleCategory: (category) =>
        set((s) => {
          const active = s.settings.categories
          const categories = active.includes(category)
            ? active.filter((c) => c !== category)
            : [...active, category]
          return { settings: { ...s.settings, categories } }
        }),
      setRevealMode: (revealMode) =>
        set((s) => ({ settings: { ...s.settings, revealMode } })),
      toggleAnnounceAnimation: () =>
        set((s) => ({
          settings: { ...s.settings, announceAnimation: !s.settings.announceAnimation },
        })),
      toggleSound: () =>
        set((s) => ({ settings: { ...s.settings, sound: !s.settings.sound } })),
      toggleVibration: () =>
        set((s) => ({
          settings: { ...s.settings, vibration: !s.settings.vibration },
        })),

      addCustomQuestion: (text, category) => {
        const clean = text.trim().replace(/\s+/g, ' ')
        if (!clean || clean.length > MAX_QUESTION_LENGTH) return false
        set((s) => ({
          customQuestions: [
            ...s.customQuestions,
            { id: `custom-${createId()}`, category, text: clean, custom: true },
          ],
        }))
        return true
      },
      removeCustomQuestion: (id) =>
        set((s) => ({
          customQuestions: s.customQuestions.filter((q) => q.id !== id),
        })),
    }),
    {
      name: 'paranoia:prefs',
      version: 1,
      partialize: ({ players, settings, customQuestions }) => ({
        players,
        settings,
        customQuestions,
      }),
      // Los ajustes guardados de versiones anteriores no tienen las opciones
      // nuevas: se completan con los valores por defecto
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<PrefsState>
        return {
          ...current,
          ...saved,
          settings: { ...DEFAULT_SETTINGS, ...saved.settings },
        }
      },
    },
  ),
)

/** Todas las preguntas disponibles: las del banco más las del grupo. */
export function getAllQuestions(custom: readonly Question[]): Question[] {
  return [...BASE_QUESTIONS, ...custom]
}

export function findQuestion(id: string | undefined): Question | undefined {
  if (!id) return undefined
  return getAllQuestions(usePrefsStore.getState().customQuestions).find(
    (q) => q.id === id,
  )
}

export function findPlayer(id: string | undefined): Player | undefined {
  if (!id) return undefined
  return usePrefsStore.getState().players.find((p) => p.id === id)
}

/* =====================================================================
 * Partida en curso: se guarda en sessionStorage para sobrevivir a una
 * recarga accidental, pero no entre sesiones del navegador
 * ===================================================================== */

export type StartError = 'notEnoughPlayers' | 'noQuestions'

interface GameState {
  phase: Phase
  turnQueue: string[]
  deck: string[]
  round: Round | null

  goTo: (phase: Phase) => void
  startGame: () => StartError | null
  nextRound: () => StartError | null
  showQuestion: () => void
  answer: (playerId: string) => void
  continueAfterAnnounce: () => void
  flip: () => void
  endGame: () => void
}

const initialGame = {
  phase: 'home' as Phase,
  turnQueue: [] as string[],
  deck: [] as string[],
  round: null as Round | null,
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialGame,

      goTo: (phase) => set({ phase }),

      startGame: () => {
        set({ turnQueue: [], deck: [], round: null })
        return get().nextRound()
      },

      nextRound: () => {
        const { players, settings, customQuestions } = usePrefsStore.getState()
        if (players.length < MIN_PLAYERS) return 'notEnoughPlayers'

        const pool = filterPool(
          getAllQuestions(customQuestions),
          settings.categories,
        )
        const { round, turnQueue, deck } = get()
        const draw = drawQuestion(deck, pool, round?.questionId ?? null)
        if (!draw) return 'noQuestions'

        const turn = nextTurn(
          turnQueue,
          players.map((p) => p.id),
          round?.askerId ?? null,
        )

        set({
          phase: 'pass',
          turnQueue: turn.queue,
          deck: draw.deck,
          round: {
            number: (round?.number ?? 0) + 1,
            askerId: turn.playerId,
            questionId: draw.questionId,
          },
        })
        return null
      },

      showQuestion: () => set({ phase: 'question' }),

      answer: (playerId) => {
        const { round } = get()
        if (!round || playerId === round.askerId) return
        set({ round: { ...round, answerId: playerId }, phase: 'announce' })
      },

      continueAfterAnnounce: () => {
        const { round } = get()
        if (!round) return
        const mode = usePrefsStore.getState().settings.revealMode
        if (mode === 'coin') {
          set({ phase: 'coin' })
        } else {
          set({ round: { ...round, revealed: isRevealed(mode) }, phase: 'reveal' })
        }
      },

      flip: () => {
        const { round } = get()
        if (!round || round.coin) return
        const coin = flipCoin()
        set({ round: { ...round, coin, revealed: isRevealed('coin', coin) } })
      },

      endGame: () => set({ ...initialGame }),
    }),
    {
      name: 'paranoia:game',
      version: 1,
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ phase, turnQueue, deck, round }) => ({
        phase,
        turnQueue,
        deck,
        round,
      }),
    },
  ),
)
