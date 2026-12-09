import { ParanoiaGame } from '../games/paranoia/ParanoiaGame'
import { Layout } from '../shared/components/Layout'

/**
 * Punto de entrada de la app. Por ahora solo existe el juego Paranoia;
 * cuando haya más tipos de juego, aquí irá el selector de juegos.
 */
export default function App() {
  return (
    <Layout>
      <ParanoiaGame />
    </Layout>
  )
}
