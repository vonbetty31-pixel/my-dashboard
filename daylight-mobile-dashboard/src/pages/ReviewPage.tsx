import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ChevronRight, Moon, PenLine, Smile } from 'lucide-react'
import { Card, SectionHeader } from '../components/Card'
import { useDashboard } from '../store/useDashboard'
import type { Review } from '../types'

const moods = ['😔', '😕', '😌', '😊', '🤩']

export function ReviewPage() {
  const { today, saveReview } = useDashboard()
  const initial = today.review
  const [form, setForm] = useState<Review>(initial ?? { happy: '', procrastinated: '', tomorrow: '', mood: 3, savedAt: '' })
  const [saved, setSaved] = useState(Boolean(initial))
  const update = (field: keyof Review, value: string | number) => setForm((current) => ({ ...current, [field]: value }))
  const submit = (event: React.FormEvent) => { event.preventDefault(); saveReview({ ...form, savedAt: new Date().toISOString() }); setSaved(true) }
  return (
    <div className="space-y-7"><header className="px-1"><p className="text-xs font-medium tracking-[0.16em] text-sky-500">SLOW EVENING</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-800">晚间复盘</h1><p className="mt-2 text-sm leading-6 text-slate-500">今天已经足够辛苦了。花三分钟，温柔地看看自己。</p></header><Card className="bg-gradient-to-br from-indigo-50/70 to-white"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-400"><Moon size={21} /></span><p className="text-sm leading-6 text-slate-600">复盘不是打分，而是为了让明天的自己，走得更轻一点。</p></div></Card><form onSubmit={submit} className="space-y-4"><section><SectionHeader title="今天最开心的一件事" /><Card><textarea value={form.happy} onChange={(event) => update('happy', event.target.value)} placeholder="哪怕只是一杯好喝的咖啡…" className="h-20 w-full resize-none bg-transparent text-sm leading-6 text-slate-600 outline-none placeholder:text-slate-300" /></Card></section><section><SectionHeader title="今天拖延了什么" /><Card><textarea value={form.procrastinated} onChange={(event) => update('procrastinated', event.target.value)} placeholder="不批评自己，只是如实记下。" className="h-20 w-full resize-none bg-transparent text-sm leading-6 text-slate-600 outline-none placeholder:text-slate-300" /></Card></section><section><SectionHeader title="明天最重要的一件事" /><Card><textarea value={form.tomorrow} onChange={(event) => update('tomorrow', event.target.value)} placeholder="让明天醒来时更有方向。" className="h-20 w-full resize-none bg-transparent text-sm leading-6 text-slate-600 outline-none placeholder:text-slate-300" /></Card></section><section><SectionHeader title="今天的心情" /><Card><div className="flex justify-between">{moods.map((mood, index) => <motion.button whileTap={{ scale: 0.85 }} type="button" key={mood} onClick={() => update('mood', index + 1)} className={`flex h-11 w-11 items-center justify-center rounded-full text-xl transition ${form.mood === index + 1 ? 'bg-sky-100 ring-2 ring-sky-300' : 'bg-slate-50 grayscale hover:grayscale-0'}`}>{mood}</motion.button>)}</div><p className="mt-4 text-center text-xs text-slate-400">{['有点累', '不太好', '平静', '不错', '闪闪发光'][form.mood - 1]}</p></Card></section><motion.button whileTap={{ scale: 0.98 }} type="submit" className="flex w-full items-center justify-center gap-2 rounded-[22px] bg-sky-500 py-4 text-sm font-semibold text-white shadow-lg shadow-sky-200">{saved ? <CheckCircle2 size={18} /> : <PenLine size={18} />}{saved ? '已保存，明天见' : '保存今天的心情'}<ChevronRight size={16} /></motion.button></form>{today.review && <p className="flex items-center justify-center gap-2 text-xs text-emerald-600"><Smile size={14} />你的这份记录，会好好保存下来。</p>}</div>
  )
}
