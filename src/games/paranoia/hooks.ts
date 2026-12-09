import { useFeedback } from '../../shared/hooks/useFeedback'
import { usePrefsStore } from './store'

/** Feedback (sonido + vibración) según los ajustes del jugador. */
export function useGameFeedback() {
  const sound = usePrefsStore((s) => s.settings.sound)
  const vibration = usePrefsStore((s) => s.settings.vibration)
  return useFeedback({ sound, vibration })
}
