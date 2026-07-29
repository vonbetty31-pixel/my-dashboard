import { AnimatePresence, motion } from 'framer-motion'

const pieces = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  x: ((index * 37) % 120) - 10,
  rotate: (index * 71) % 360,
  color: ['#78c7ed', '#b6e6db', '#ffd998', '#c9d9f8'][index % 4],
}))

export function Confetti({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none fixed inset-x-0 top-20 z-50 mx-auto h-64 max-w-md overflow-hidden">
          {pieces.map((piece) => (
            <motion.i
              key={piece.id}
              initial={{ opacity: 1, x: '50vw', y: 20, rotate: 0, scale: 0.6 }}
              animate={{ opacity: 0, x: `${piece.x}vw`, y: 250, rotate: piece.rotate, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, delay: (piece.id % 6) * 0.04, ease: 'easeOut' }}
              className="absolute h-2 w-1 rounded-full"
              style={{ background: piece.color }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}
