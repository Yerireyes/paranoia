import { Layout } from '../shared/components/Layout'

/**
 * Punto de entrada de la app. Por ahora solo existe el juego Paranoia;
 * cuando haya más tipos de juego, aquí irá el selector de juegos.
 */
export default function App() {
  return (
    <Layout>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="font-display text-6xl font-extrabold tracking-tight">
          Paranoia
        </h1>
        <p className="mt-3 text-mute">Próximamente…</p>
      </div>
    </Layout>
  )
}
