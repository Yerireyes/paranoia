import { Sheet } from '../../../shared/components/Sheet'
import { CATEGORY_META } from '../categories'
import { MIN_PLAYERS } from '../engine'
import { CATEGORIES } from '../types'

const RULES = [
  `Se juega con un solo móvil y al menos ${MIN_PLAYERS} jugadores.`,
  'En cada ronda el juego elige a alguien al azar. Solo esa persona mira la pantalla.',
  'Mantiene pulsado para leer la pregunta en secreto y elige a otro jugador como respuesta.',
  'El móvil vuelve al grupo y se anuncia el nombre elegido… pero no la pregunta.',
  'El nombrado lanza la moneda: si sale cara, la pregunta se revela; si sale cruz, se queda en secreto para siempre.',
  'Nadie repite turno hasta que todos hayan jugado.',
]

interface RulesSheetProps {
  open: boolean
  onClose: () => void
}

export function RulesSheet({ open, onClose }: RulesSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Reglas">
      <ol className="space-y-4">
        {RULES.map((rule, i) => (
          <li key={rule} className="flex gap-4">
            <span className="w-6 shrink-0 font-display text-2xl leading-none font-extrabold text-blood">
              {i + 1}
            </span>
            <span className="leading-relaxed text-bone/90">{rule}</span>
          </li>
        ))}
      </ol>

      <p className="mt-6 rounded-2xl bg-ink p-4 text-sm leading-relaxed text-mute">
        En <span className="text-bone">Ajustes</span> puedes cambiar la moneda por
        "Siempre se revela" o "Nunca se revela".
      </p>

      <h3 className="mt-8 mb-3 text-sm font-semibold tracking-wider text-mute uppercase">
        Categorías
      </h3>
      <ul className="space-y-2">
        {CATEGORIES.map((c) => {
          const meta = CATEGORY_META[c]
          return (
            <li key={c} className={`rounded-2xl border-l-4 ${meta.border} bg-ink p-4`}>
              <span className={`font-display text-lg font-bold ${meta.text}`}>
                {meta.label}
              </span>
              {c === 'daring' && (
                <span className="ml-2 rounded-full bg-mean px-2 py-0.5 text-xs font-bold text-ink">
                  +18
                </span>
              )}
              <span className="block text-sm text-mute">{meta.description}</span>
            </li>
          )
        })}
      </ul>

      <p className="mt-8 text-center font-display text-lg text-mute italic">
        Si te nombran y sale cruz… te quedarás con la duda. Esa es la gracia.
      </p>
    </Sheet>
  )
}
