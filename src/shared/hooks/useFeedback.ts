import { useCallback } from 'react'

export type FeedbackKind =
  | 'tap'
  | 'tick'
  | 'select'
  | 'flip'
  | 'heads'
  | 'tails'
  | 'reveal'
  | 'stamp'

interface FeedbackOptions {
  sound: boolean
  vibration: boolean
}

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null
  audioCtx ??= new AudioContext()
  // Los navegadores suspenden el audio hasta la primera interacción
  if (audioCtx.state === 'suspended') void audioCtx.resume()
  return audioCtx
}

/** Notas cortas sintetizadas: no hace falta descargar archivos de audio. */
const TONES: Record<FeedbackKind, { freqs: number[]; step: number; type: OscillatorType }> = {
  tap: { freqs: [520], step: 0.05, type: 'sine' },
  tick: { freqs: [1200], step: 0.018, type: 'square' },
  select: { freqs: [440, 660], step: 0.06, type: 'triangle' },
  flip: { freqs: [300, 380, 460, 540, 620, 700], step: 0.07, type: 'square' },
  heads: { freqs: [523, 659, 784, 1046], step: 0.09, type: 'triangle' },
  tails: { freqs: [392, 330, 262], step: 0.12, type: 'sine' },
  reveal: { freqs: [330, 440, 554, 660], step: 0.08, type: 'triangle' },
  stamp: { freqs: [160, 95], step: 0.09, type: 'triangle' },
}

const VIBRATIONS: Record<FeedbackKind, number | number[]> = {
  tap: 10,
  tick: 6,
  select: 20,
  flip: [15, 40, 15, 40, 15],
  heads: [60, 40, 120],
  tails: 150,
  reveal: [40, 30, 80],
  stamp: 70,
}

/**
 * El navegador bloquea la vibración hasta que el usuario toca la página
 * (por ejemplo, si se recarga en mitad de una animación).
 */
function canVibrate(): boolean {
  if (typeof navigator === 'undefined' || !('vibrate' in navigator)) return false
  return navigator.userActivation?.hasBeenActive ?? true
}

function playTone(kind: FeedbackKind) {
  const ctx = getAudioContext()
  if (!ctx) return
  const { freqs, step, type } = TONES[kind]
  const start = ctx.currentTime
  freqs.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = start + i * step
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.6)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + step * 1.7)
  })
}

/**
 * Sonido + vibración. La vibración no existe en iPhone (Safari):
 * ahí simplemente no hace nada.
 */
export function useFeedback({ sound, vibration }: FeedbackOptions) {
  return useCallback(
    (kind: FeedbackKind) => {
      if (sound) {
        try {
          playTone(kind)
        } catch {
          /* audio no disponible */
        }
      }
      if (canVibrate() && vibration) {
        navigator.vibrate(VIBRATIONS[kind])
      }
    },
    [sound, vibration],
  )
}
