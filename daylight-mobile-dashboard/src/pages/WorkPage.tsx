import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, Flame, Minus, PackagePlus, Plus, Sparkles, Target } from 'lucide-react'
import { Card, SectionHeader } from '../components/Card'
import { CircularProgress } from '../components/CircularProgress'
import { Confetti } from '../components/Confetti'
import { useDashboard } from '../store/useDashboard'
import { dateRange, getDay } from '../utils/date'

export function WorkPage() {
  const { data, today, incrementWork } = useDashboard()
  const [celebrating, setCelebrating] = useState(false)
  const streak = useMemo(() => {
    let result = 0
    for (const date of [...dateRange(365)].reverse()) {
      if (getDay(data, date).ecommerceCount >= 50) result += 1
      else break
    }
    return result
  }, [data])

  const add = (amount: number) => {
    const before = today.ecommerceCount
    incrementWork(amount)
    if (before < 50 && before + amount >= 50) {
      setCelebrating(true)
      window.setTimeout(() => setCelebrating(false), 1800)
    }
  }

  return (
    <div className="space-y-7">
      <Confetti show={celebrating} />
      <header className="px-1"><p className="text-xs font-medium tracking-[0.16em] text-sky-500">WORKSPACE</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-800">跨境电商</h1><p className="mt-2 text-sm leading-6 text-slate-500">把今天的新品，一件一件地上好。</p></header>
      <Card className="overflow-hidden !p-0">
        <div className="bg-gradient-to-br from-sky-100 via-white to-cyan-50 p-6">
          <div className="flex items-start justify-between"><div><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-sm"><PackagePlus size={21} /></span><p className="mt-5 text-sm font-medium text-slate-500">今日目标</p><h2 className="mt-1 text-3xl font-semibold text-slate-800">50 <span className="text-sm font-normal text-slate-400">个产品</span></h2></div><CircularProgress value={today.ecommerceCount} max={50} size={126} label={`${today.ecommerceCount}/50`} sublabel="今日完成" /></div>
        </div>
        <div className="p-5"><div className="flex items-center justify-between"><span className="text-sm text-slate-500">快速记录</span><button onClick={() => add(-1)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-50" aria-label="减少一个"><Minus size={18} /></button></div><div className="mt-3 grid grid-cols-3 gap-3">{[1, 5, 10].map((amount) => <motion.button whileTap={{ scale: 0.95 }} key={amount} onClick={() => add(amount)} className="rounded-2xl border border-sky-100 bg-sky-50 py-4 text-sm font-semibold text-sky-600 transition hover:bg-sky-100"><Plus className="mr-1 inline" size={16} />{amount}</motion.button>)}</div></div>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Card className="!p-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-400"><Flame size={19} /></span><p className="mt-4 text-xs text-slate-400">连续完成</p><p className="mt-1 text-2xl font-semibold text-slate-800">{streak} <span className="text-sm font-normal text-slate-400">天</span></p></Card>
        <Card className="!p-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-400"><Award size={19} /></span><p className="mt-4 text-xs text-slate-400">累计上架</p><p className="mt-1 text-2xl font-semibold text-slate-800">{Object.values(data.days).reduce((sum, day) => sum + day.ecommerceCount, 0)} <span className="text-sm font-normal text-slate-400">个</span></p></Card>
      </div>
      <section><SectionHeader eyebrow="A GENTLE REMINDER" title="今日小提醒" /><Card className="bg-gradient-to-r from-white to-sky-50/80"><div className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-500"><Target size={19} /></span><p className="text-sm leading-6 text-slate-600">不追求一口气完成。每上架 1 个，都是在给未来的自己铺路。</p></div></Card></section>
      {today.ecommerceCount >= 50 && <Card className="border-emerald-100 bg-emerald-50/70"><div className="flex items-center gap-3"><CheckCircle2 className="text-emerald-500" /><div><p className="font-semibold text-emerald-800">今天的目标完成了</p><p className="mt-1 text-xs text-emerald-600">可以放心地享受一点轻松时刻。</p></div></div></Card>}
    </div>
  )
}
