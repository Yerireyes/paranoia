import type { Category, RevealMode } from './types'

export const CATEGORY_META: Record<
  Category,
  { label: string; description: string; text: string; bg: string; border: string }
> = {
  fun: {
    label: 'Fun',
    description: 'Divertidas y absurdas',
    text: 'text-fun',
    bg: 'bg-fun',
    border: 'border-fun',
  },
  mean: {
    label: 'Mean',
    description: 'Crueles, para picar al grupo',
    text: 'text-mean',
    bg: 'bg-mean',
    border: 'border-mean',
  },
  daring: {
    label: 'Daring',
    description: 'Atrevidas y comprometidas',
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
