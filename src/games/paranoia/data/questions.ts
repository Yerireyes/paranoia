import type { Question } from '../types'

/**
 * Banco de preguntas incluido en la app.
 * Todas deben poder responderse con el nombre de otro jugador.
 */
export const BASE_QUESTIONS: Question[] = [
  { id: 'fun-001', category: 'fun', text: '¿Quién sobreviviría menos tiempo en una isla desierta?' },
  { id: 'fun-002', category: 'fun', text: '¿Quién sería el peor compañero de piso?' },
  { id: 'mean-001', category: 'mean', text: '¿Quién es la persona más falsa de este grupo?' },
  { id: 'mean-002', category: 'mean', text: '¿A quién no le contarías nunca un secreto?' },
  { id: 'daring-001', category: 'daring', text: '¿Con quién de aquí tendrías una cita?' },
  { id: 'daring-002', category: 'daring', text: '¿Quién crees que tiene el secreto más oscuro?' },
]
