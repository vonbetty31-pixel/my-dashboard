import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function Card({ children, className = '', onClick }: CardProps) {
  return (
    <motion.section
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`rounded-[22px] border border-white/80 bg-white/85 p-5 shadow-[0_10px_35px_rgba(94,156,195,0.10)] backdrop-blur-sm ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.section>
  )
}

export function SectionHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between px-1">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-medium tracking-[0.16em] text-sky-500 uppercase">{eyebrow}</p>}
        <h2 className="text-lg font-semibold tracking-tight text-slate-800">{title}</h2>
      </div>
      {action}
    </div>
  )
}
