import { motion } from 'framer-motion'

export function ProgressBar({ value, max, className = '' }: { value: number; max: number; className?: string }) {
  const percentage = Math.min((value / Math.max(max, 1)) * 100, 100)
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-sky-100/80 ${className}`}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
    </div>
  )
}
