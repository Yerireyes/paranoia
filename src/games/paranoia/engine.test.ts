import { describe, expect, it } from 'vitest'
import {
  buildReelSequence,
  createTurnQueue,
  drawQuestion,
  filterPool,
  flipCoin,
  isRevealed,
  MAX_PLAYERS,
  nextTurn,
  normalizeName,
  validatePlayerName,
} from './engine'
import type { Player, Question } from './types'

/** Rng determinista (LCG) para tests reproducibles. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const players = (names: string[]): Player[] =>
  names.map((name, i) => ({ id: `p${i}`, name }))

describe('validatePlayerName', () => {
  it('acepta un nombre válido', () => {
    expect(validatePlayerName('Ana', [])).toBeNull()
  })

  it('rechaza vacíos y espacios', () => {
    expect(validatePlayerName('   ', [])).toBe('empty')
  })

  it('rechaza duplicados sin importar mayúsculas ni espacios', () => {
    expect(validatePlayerName('  ana ', players(['Ana']))).toBe('duplicate')
  })

  it('rechaza nombres demasiado largos', () => {
    expect(validatePlayerName('a'.repeat(21), [])).toBe('tooLong')
  })

  it('rechaza cuando la lista está llena', () => {
    const full = players(Array.from({ length: MAX_PLAYERS }, (_, i) => `J${i}`))
    expect(validatePlayerName('Nuevo', full)).toBe('full')
  })

  it('normaliza espacios internos', () => {
    expect(normalizeName('  Ana   María ')).toBe('Ana María')
  })
})

describe('turnos', () => {
  const ids = ['a', 'b', 'c', 'd']

  it('todos juegan una vez antes de que alguien repita', () => {
    const rng = seeded(1)
    let queue: string[] = []
    let last: string | null = null
    for (let vuelta = 0; vuelta < 5; vuelta++) {
      const seen = new Set<string>()
      for (let i = 0; i < ids.length; i++) {
        const turn = nextTurn(queue, ids, last, rng)
        seen.add(turn.playerId)
        queue = turn.queue
        last = turn.playerId
      }
      expect(seen.size).toBe(ids.length)
    }
  })

  it('nadie juega dos veces seguidas al cambiar de vuelta', () => {
    for (let seed = 0; seed < 200; seed++) {
      const rng = seeded(seed)
      expect(createTurnQueue(ids, 'a', rng)[0]).not.toBe('a')
    }
  })

  it('ignora jugadores que ya no están', () => {
    const turn = nextTurn(['x', 'b'], ['a', 'b', 'c'], null)
    expect(turn.playerId).toBe('b')
  })
})

describe('tira de la tragamonedas', () => {
  it('termina en el ganador, con la longitud pedida y sin repetidos seguidos', () => {
    for (let seed = 0; seed < 50; seed++) {
      const seq = buildReelSequence(['a', 'b', 'c'], 'b', 25, seeded(seed))
      expect(seq).toHaveLength(25)
      expect(seq.at(-1)).toBe('b')
      for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1])
    }
  })

  it('con un solo jugador devuelve solo al ganador', () => {
    expect(buildReelSequence(['a'], 'a', 10)).toEqual(['a'])
  })
})

describe('mazo de preguntas', () => {
  const pool: Question[] = [
    { id: 'q1', category: 'fun', text: '1' },
    { id: 'q2', category: 'mean', text: '2' },
    { id: 'q3', category: 'daring', text: '3' },
  ]

  it('filtra por categorías activas', () => {
    expect(filterPool(pool, ['fun', 'daring']).map((q) => q.id)).toEqual(['q1', 'q3'])
  })

  it('no repite preguntas hasta agotar el mazo', () => {
    const rng = seeded(7)
    let deck: string[] = []
    let last: string | null = null
    const seen = new Set<string>()
    for (let i = 0; i < pool.length; i++) {
      const draw: { questionId: string; deck: string[] } = drawQuestion(
        deck,
        pool,
        last,
        rng,
      )!
      seen.add(draw.questionId)
      deck = draw.deck
      last = draw.questionId
    }
    expect(seen.size).toBe(pool.length)
  })

  it('al rebarajar no repite la última pregunta', () => {
    for (let seed = 0; seed < 100; seed++) {
      const draw = drawQuestion([], pool, 'q1', seeded(seed))!
      expect(draw.questionId).not.toBe('q1')
    }
  })

  it('devuelve null si no hay preguntas', () => {
    expect(drawQuestion([], [], null)).toBeNull()
  })
})

describe('revelación', () => {
  it('moneda: cara revela, cruz no', () => {
    expect(isRevealed('coin', 'heads')).toBe(true)
    expect(isRevealed('coin', 'tails')).toBe(false)
  })

  it('modos fijos ignoran la moneda', () => {
    expect(isRevealed('always')).toBe(true)
    expect(isRevealed('never', 'heads')).toBe(false)
  })

  it('flipCoin usa el rng', () => {
    expect(flipCoin(() => 0.1)).toBe('heads')
    expect(flipCoin(() => 0.9)).toBe('tails')
  })
})
