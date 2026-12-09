import { motion } from 'framer-motion'
import type { CoinSide } from '../types'

interface CoinProps {
  /** undefined mientras no se ha lanzado */
  result?: CoinSide
  onLanded?: () => void
}

const FACE =
  'absolute inset-0 flex flex-col items-center justify-center rounded-full border-8 font-display font-extrabold [backface-visibility:hidden]'

/** Moneda 3D. Al recibir resultado gira varias vueltas y cae en ese lado. */
export function Coin({ result, onLanded }: CoinProps) {
  // 5 vueltas completas; cruz termina girada 180°
  const rotateY = result ? 360 * 5 + (result === 'tails' ? 180 : 0) : 0

  return (
    <div className="[perspective:900px]">
      <motion.div
        className="relative h-48 w-48 [transform-style:preserve-3d]"
        animate={{ rotateY, y: result ? [0, -140, 0] : 0 }}
        transition={{ duration: result ? 1.8 : 0, ease: [0.2, 0.7, 0.3, 1] }}
        onAnimationComplete={() => result && onLanded?.()}
      >
        <div className={`${FACE} border-fun/60 bg-fun text-ink`}>
          <span className="text-6xl" aria-hidden>👁</span>
          <span className="mt-1 text-xl tracking-widest">CARA</span>
        </div>
        <div className={`${FACE} border-ink-3 bg-ink-2 text-mute [transform:rotateY(180deg)]`}>
          <span className="text-6xl" aria-hidden>🤫</span>
          <span className="mt-1 text-xl tracking-widest">CRUZ</span>
        </div>
      </motion.div>
    </div>
  )
}
