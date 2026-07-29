import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Clock3, Sparkles, X } from 'lucide-react'
import type { TaskId } from '../types'
import { useDashboard } from '../store/useDashboard'

const choices: { id: TaskId; title: string; description: string }[] = [
  { id: 'work', title: '上架新品', description: '给店铺加一点新鲜感' },
  { id: 'thesis', title: '毕设', description: '专心写下一个小段落' },
  { id: 'english', title: '英语', description: '听、读或学习几个单词' },
]

function softBeep() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    const ctx = new AudioContext()
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    oscillator.frequency.value = 660
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start()
    oscillator.stop(ctx.currentTime + 0.5)
  } catch { /* Audio is an optional enhancement. */ }
}

declare global {
  interface Window { webkitAudioContext?: typeof AudioContext }
}

export function FocusModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addFocusSession } = useDashboard()
  const [chosen, setChosen] = useState<TaskId | null>(null)
  const [seconds, setSeconds] = useState(25 * 60)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    if (!chosen || complete || !open) return
    const timer = window.setInterval(() => setSeconds((time) => time - 1), 1000)
    return () => window.clearInterval(timer)
  }, [chosen, complete, open])

  useEffect(() => {
    if (seconds !== 0 || !chosen || complete) return
    softBeep()
    addFocusSession(chosen)
    setComplete(true)
  }, [seconds, chosen, complete, addFocusSession])

  useEffect(() => {
    if (!open) {
      const timeout = window.setTimeout(() => { setChosen(null); setSeconds(25 * 60); setComplete(false) }, 250)
      return () => window.clearTimeout(timeout)
    }
  }, [open])

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const remain = String(seconds % 60).padStart(2, '0')
  const selected = choices.find((choice) => choice.id === chosen)

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end justify-center bg-slate-800/20 p-4 backdrop-blur-sm sm:items-center">
          <motion.div initial={{ y: 32, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0 }} className="w-full max-w-sm rounded-[30px] bg-[#fbfdff] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-600"><Sparkles size={18} /><span className="text-sm font-semibold">专注时刻</span></div>
              <button onClick={onClose} className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100"><X size={20} /></button>
            </div>
            {!chosen ? (
              <>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-800">今天要专注什么？</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">只做一件事就好，给自己 25 分钟。</p>
                <div className="mt-6 space-y-3">
                  {choices.map((choice, index) => (
                    <motion.button whileTap={{ scale: 0.98 }} key={choice.id} onClick={() => setChosen(choice.id)} className="flex w-full items-center gap-4 rounded-2xl border border-sky-100 bg-white p-4 text-left transition hover:border-sky-300 hover:bg-sky-50/50">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sm font-bold text-sky-600">0{index + 1}</span>
                      <span><strong className="block font-medium text-slate-700">{choice.title}</strong><small className="mt-1 block text-slate-400">{choice.description}</small></span>
                    </motion.button>
                  ))}
                </div>
              </>
            ) : complete ? (
              <div className="py-9 text-center"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500"><CheckCircle2 size={34} /></span><h2 className="mt-5 text-2xl font-semibold text-slate-800">你完成了一次专注！</h2><p className="mt-2 text-sm text-slate-500">这一小段安静的时间，很珍贵。</p><button onClick={onClose} className="mt-7 rounded-2xl bg-sky-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200">收下这份完成感</button></div>
            ) : (
              <div className="py-4 text-center"><p className="text-sm text-sky-600">正在专注 · {selected?.title}</p><div className="mt-7 flex items-center justify-center gap-2 font-mono text-6xl font-medium tracking-tighter text-slate-800"><Clock3 className="text-sky-400" size={32} /><span>{minutes}:{remain}</span></div><p className="mt-5 text-sm text-slate-400">慢慢来，专注在眼前这一件事。</p><button onClick={onClose} className="mt-9 text-sm font-medium text-slate-400">先结束这次专注</button></div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
