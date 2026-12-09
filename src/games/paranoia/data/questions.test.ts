import { describe, expect, it } from 'vitest'
import { MAX_QUESTION_LENGTH } from '../engine'
import { CATEGORIES } from '../types'
import { BASE_QUESTIONS } from './questions'

describe('banco de preguntas', () => {
  it('los ids son únicos', () => {
    const ids = BASE_QUESTIONS.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('no hay textos repetidos', () => {
    const texts = BASE_QUESTIONS.map((q) => q.text.toLowerCase())
    expect(new Set(texts).size).toBe(texts.length)
  })

  it('cada categoría tiene al menos 40 preguntas', () => {
    for (const c of CATEGORIES) {
      expect(BASE_QUESTIONS.filter((q) => q.category === c).length).toBeGreaterThanOrEqual(40)
    }
  })

  it('todas son preguntas y caben en pantalla', () => {
    for (const q of BASE_QUESTIONS) {
      expect(q.text.startsWith('¿') && q.text.endsWith('?')).toBe(true)
      expect(q.text.length).toBeLessThanOrEqual(MAX_QUESTION_LENGTH)
    }
  })
})
