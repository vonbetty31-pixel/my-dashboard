import { motion } from 'framer-motion'

interface CircularProgressProps {
  value: number
  max: number
  size?: number
  stroke?: number
  label: string
  sublabel?: string
}

export function CircularProgress({ value, max, size = 132, stroke = 11, label, sublabel }: CircularProgressProps) {
  const safeMax = Math.max(max, 1)
  const percent = Math.min(value / safeMax, 1)
  const radius = (size - stroke) / 2
  const circumference = radius * Math.PI * 2

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e8f4fb" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - percent) }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#64bce7" />
            <stop offset="1" stopColor="#8bd7d0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold tracking-tight text-slate-800">{label}</span>
        {sublabel && <span className="mt-0.5 text-[10px] text-slate-400">{sublabel}</span>}
      </div>
    </div>
  )
}
