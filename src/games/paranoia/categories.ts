import type { Category, RevealMode } from './types'

export const CATEGORY_META: Record<
  Category,
  { label: string; description: string; text: string; bg: string; border: string }
> = {
  fun: {
    label: 'Divertidas',
    description: 'Para reírse un rato',
    text: 'text-fun',
    bg: 'bg-fun',
    border: 'border-fun',
  },
  mean: {
    label: 'Venenosas',
    description: 'Para sacar los trapitos al sol',
    text: 'text-mean',
    bg: 'bg-mean',
    border: 'border-mean',
  },
  daring: {
    label: 'Picantes',
    description: 'Las que nadie quiere que le toquen',
    text: 'text-daring',
    bg: 'bg-daring',
    border: 'border-daring',
  },
}

export const REVEAL_META: Record<RevealMode, { label: string; description: string }> = {
  coin: {
    label: 'Moneda',
    description: 'El elegido lanza una moneda: cara se revela, cruz queda en secreto',
  },
  always: { label: 'Siempre', description: 'La pregunta se revela en todas las rondas' },
  never: { label: 'Nunca', description: 'La pregunta no se revela jamás' },
}
