import { shuffle, type Rng } from '../../shared/lib/random'
import type { Category, CoinSide, Player, Question, RevealMode } from './types'

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 20
export const MAX_NAME_LENGTH = 20
export const MAX_QUESTION_LENGTH = 160

/* ---------- Jugadores ---------- */

export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

export type NameError = 'empty' | 'tooLong' | 'duplicate' | 'full'

/** Valida un nombre nuevo frente a la lista actual. Devuelve null si es válido. */
export function validatePlayerName(
  name: string,
  players: readonly Player[],
): NameError | null {
  const clean = normalizeName(name)
  if (!clean) return 'empty'
  if (clean.length > MAX_NAME_LENGTH) return 'tooLong'
  if (players.length >= MAX_PLAYERS) return 'full'
  const lower = clean.toLocaleLowerCase('es')
  if (players.some((p) => p.name.toLocaleLowerCase('es') === lower)) {
    return 'duplicate'
  }
  return null
}

/* ---------- Turnos: aleatorio sin repetir ---------- */

/**
 * Crea una nueva cola barajada con todos los jugadores. Si el primero de la
 * cola coincide con quien jugó el último turno, se intercambia para que
 * nadie juegue dos veces seguidas al empezar una vuelta nueva.
 */
export function createTurnQueue(
  playerIds: readonly string[],
  lastId: string | null,
  rng: Rng = Math.random,
): string[] {
  const queue = shuffle(playerIds, rng)
  if (queue.length > 1 && queue[0] === lastId) {
    const swapWith = 1 + Math.floor(rng() * (queue.length - 1))
    ;[queue[0], queue[swapWith]] = [queue[swapWith], queue[0]]
  }
  return queue
}

/**
 * Saca el siguiente jugador. Cuando la cola se vacía empieza una vuelta
 * nueva, así todos juegan una vez antes de que alguien repita.
 */
export function nextTurn(
  queue: readonly string[],
  playerIds: readonly string[],
  lastId: string | null,
  rng: Rng = Math.random,
): { playerId: string; queue: string[] } {
  if (playerIds.length === 0) throw new Error('No hay jugadores')
  const valid = queue.filter((id) => playerIds.includes(id))
  const current = valid.length > 0 ? valid : createTurnQueue(playerIds, lastId, rng)
  const [playerId, ...rest] = current
  return { playerId, queue: rest }
}

/**
 * Tira de nombres para la animación de tragamonedas: `length` elementos
 * al azar que terminan en el ganador, sin dos nombres iguales seguidos.
 */
export function buildReelSequence(
  ids: readonly string[],
  winnerId: string,
  length: number,
  rng: Rng = Math.random,
): string[] {
  if (ids.length <= 1 || length <= 1) return [winnerId]
  const seq: string[] = new Array(length)
  seq[length - 1] = winnerId
  // Se construye hacia atrás para garantizar que el penúltimo no sea el ganador
  for (let i = length - 2; i >= 0; i--) {
    const options = ids.filter((id) => id !== seq[i + 1])
    seq[i] = options[Math.floor(rng() * options.length)]
  }
  return seq
}

/* ---------- Mazo de preguntas: sin repetir hasta agotarse ---------- */

export function filterPool(
  questions: readonly Question[],
  categories: readonly Category[],
): Question[] {
  return questions.filter((q) => categories.includes(q.category))
}

/**
 * Saca la siguiente pregunta del mazo. Si el mazo está vacío (o se quedó
 * con preguntas que ya no están en el pool) se vuelve a barajar.
 * Devuelve null si no hay preguntas disponibles.
 */
export function drawQuestion(
  deck: readonly string[],
  pool: readonly Question[],
  lastId: string | null,
  rng: Rng = Math.random,
): { questionId: string; deck: string[] } | null {
  if (pool.length === 0) return null
  const poolIds = pool.map((q) => q.id)
  let current = deck.filter((id) => poolIds.includes(id))
  if (current.length === 0) {
    current = shuffle(poolIds, rng)
    if (current.length > 1 && current[0] === lastId) {
      current.push(current.shift()!)
    }
  }
  const [questionId, ...rest] = current
  return { questionId, deck: rest }
}

/* ---------- Revelación ---------- */

export function flipCoin(rng: Rng = Math.random): CoinSide {
  return rng() < 0.5 ? 'heads' : 'tails'
}

export function isRevealed(mode: RevealMode, coin?: CoinSide): boolean {
  if (mode === 'always') return true
  if (mode === 'never') return false
  return coin === 'heads'
}
