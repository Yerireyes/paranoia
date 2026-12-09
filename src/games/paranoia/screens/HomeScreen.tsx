import { Button } from '../../../shared/components/Button'
import { Eye } from '../components/Eye'
import { useGameFeedback } from '../hooks'
import { useGameStore } from '../store'

const STEPS = [
  'Se elige a un jugador al azar y solo él ve la pregunta.',
  'Responde en voz alta con el nombre de otro jugador.',
  'Nadie sabe qué se preguntó… salvo que la moneda lo revele.',
]

export function HomeScreen() {
  const goTo = useGameStore((s) => s.goTo)
  const feedback = useGameFeedback()

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Eye size={150} />
        <h1 className="mt-6 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">
          Paranoia
        </h1>
        <p className="mt-2 text-lg text-mute">¿Qué habrán preguntado sobre ti?</p>

        <ol className="mt-10 w-full space-y-3 text-left">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-3 rounded-2xl bg-ink-2 p-4">
              <span className="font-display text-xl font-extrabold text-blood">{i + 1}</span>
              <span className="text-sm leading-relaxed text-bone/90">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          block
          onClick={() => {
            feedback('tap')
            goTo('players')
          }}
        >
          Jugar
        </Button>
        <Button
          block
          variant="secondary"
          onClick={() => {
            feedback('tap')
            goTo('customQuestions')
          }}
        >
          Preguntas propias
        </Button>
      </div>
    </div>
  )
}
