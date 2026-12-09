import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'

/** Retraso con el que cae el sello, en segundos (también lo usa el sonido) */
export const SEAL_DELAY_S = 0.4

/**
 * Capa que cubre la pantalla al confirmar la elección: el nombre elegido
 * en grande y un sello "ELEGIDO" que cae encima con una sacudida.
 */
export function ChoiceSeal({ name }: { name: string }) {
  // En un portal para cubrir toda la pantalla aunque la lista de nombres sea larga
  return createPortal(
    <motion.div
      role="status"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/95 text-center backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="flex flex-col items-center"
        animate={{ x: [0, -10, 9, -6, 4, 0] }}
        transition={{ delay: SEAL_DELAY_S + 0.08, duration: 0.35 }}
      >
        <motion.p
          className="text-lg text-mute"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Has elegido a
        </motion.p>
        <motion.h2
          className="mt-2 max-w-full px-4 font-display text-6xl font-extrabold break-words text-bone"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          {name}
        </motion.h2>

        <motion.div
          className="mt-6 rounded-xl border-4 border-blood px-5 py-2 font-display text-3xl font-extrabold tracking-[0.2em] text-blood uppercase"
          initial={{ opacity: 0, scale: 3, rotate: -24 }}
          animate={{ opacity: 1, scale: 1, rotate: -10 }}
          transition={{ delay: SEAL_DELAY_S, type: 'spring', stiffness: 600, damping: 22 }}
        >
          Elegido
        </motion.div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
