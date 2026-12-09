# Paranoia

Juego de fiesta para jugar con un solo móvil. Se elige a un jugador al azar,
solo él ve la pregunta y responde con el nombre de otro jugador. Nadie más
sabe qué se preguntó… salvo que la moneda decida revelarlo.

Pensado primero para móvil, también funciona en ordenador.

## Stack

- **React + Vite + TypeScript**: sitio 100 % estático, sin backend.
- **Tailwind CSS v4**: estilos.
- **Zustand**: estado del juego; jugadores, ajustes y preguntas
  personalizadas se guardan en `localStorage`.
- **Framer Motion**: animaciones.
- **Vitest**: tests de la lógica del juego.

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm test         # tests
npm run build    # build de producción en dist/
npm run lint     # lint con oxlint
```

## Estructura

La app está organizada para poder añadir más tipos de juego en el futuro:

```
src/
├─ app/              # punto de entrada (futuro selector de juegos)
├─ shared/           # piezas comunes a todos los juegos
│  ├─ components/
│  ├─ hooks/
│  └─ lib/
└─ games/
   └─ paranoia/      # módulo del juego Paranoia
      ├─ data/       # banco de preguntas
      ├─ engine.ts   # lógica pura (turnos, mazo, moneda)
      ├─ store.ts    # estado (Zustand)
      ├─ screens/    # una pantalla por fase del juego
      └─ components/
```

## Convenciones de Git

### Commits: [Conventional Commits](https://www.conventionalcommits.org/es/)

```
<tipo>(<ámbito opcional>): <descripción en imperativo>
```

| Tipo       | Uso                                                |
| ---------- | -------------------------------------------------- |
| `feat`     | Nueva funcionalidad                                |
| `fix`      | Corrección de un error                             |
| `refactor` | Cambio de código que no añade funciones ni arregla |
| `style`    | Estilos visuales o formato, sin cambiar lógica     |
| `test`     | Añadir o corregir tests                            |
| `docs`     | Documentación                                      |
| `chore`    | Configuración, dependencias, tareas de mantenimiento |
| `perf`     | Mejora de rendimiento                              |
| `ci`       | Integración / despliegue continuo                  |

Ejemplo: `feat(paranoia): añadir lanzamiento de moneda`

### Ramas: una rama por historia de usuario

```
feature/<módulo>/<número de historia>
fix/<módulo>/<número de historia>
```

- `<módulo>`: el juego o área (`paranoia`, `core`, …).
- `<número>`: 4 dígitos, correlativo **dentro de cada módulo**.

Ejemplo: `feature/paranoia/0001` es la primera historia de usuario del
módulo Paranoia. Cada rama se integra en `main` con merge `--no-ff`.

### Historias de usuario

| Rama                    | Historia                                                                  |
| ----------------------- | ------------------------------------------------------------------------- |
| `feature/paranoia/0001` | Como grupo, quiero turnos justos y preguntas sin repetir (motor + estado)  |
| `feature/paranoia/0002` | Como jugador, quiero jugar una partida completa en un solo móvil           |
| `feature/paranoia/0003` | Como grupo, quiero un banco de preguntas y poder añadir las nuestras       |
| `feature/paranoia/0004` | Como grupo, quiero categorías en español y preguntas más picantes          |
| `feature/paranoia/0005` | Como grupo, quiero una portada con intriga, reglas a mano y una tragamonedas al elegir el turno |
| `feature/paranoia/0006` | Como grupo, quiero suspense cuando el jugador elige a quién nombrar        |
| `feature/paranoia/0007` | Como grupo, quiero poder quitar el suspense si decimos el nombre en voz alta |

## Despliegue

Sitio estático: se despliega gratis en **Vercel** (o Netlify / Cloudflare
Pages) importando el repositorio. Comando de build `npm run build`,
carpeta de salida `dist`.
