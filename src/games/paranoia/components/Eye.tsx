import { motion } from 'framer-motion'

/** Ojo vigilante, símbolo del juego. La pupila se mueve sola. */
export function Eye({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 100 60" aria-hidden>
      <path d="M2 30C16 10 32 2 50 2s34 8 48 28C84 50 68 58 50 58S16 50 2 30z" fill="#f4f1ea" />
      <motion.g
        animate={{ x: [0, 12, 12, -12, -12, 0], y: [0, 0, 4, 4, -2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="50" cy="30" r="17" fill="#ff3d5a" />
        <circle cx="50" cy="30" r="7" fill="#0b0a10" />
        <circle cx="55" cy="25" r="3" fill="#f4f1ea" opacity="0.8" />
      </motion.g>
      <motion.rect
        x="0"
        y="0"
        width="100"
        height="60"
        fill="#0b0a10"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 0, 1, 0, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
        style={{ originY: 0 }}
      />
    </svg>
  )
}
