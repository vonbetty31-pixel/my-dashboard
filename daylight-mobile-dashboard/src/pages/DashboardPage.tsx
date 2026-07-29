import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, CheckCircle2, ChevronRight, CircleDollarSign, Coffee, Droplets, GraduationCap, HeartPulse, Languages, MoonStar, Plus, Sparkles, SunMedium, Utensils, BriefcaseBusiness } from 'lucide-react'
import { Card, SectionHeader } from '../components/Card'
import { CircularProgress } from '../components/CircularProgress'
import { Confetti } from '../components/Confetti'
import { ProgressBar } from '../components/ProgressBar'
import { useDashboard } from '../store/useDashboard'
import type { HabitId, Page, TaskId } from '../types'
import { getDateLabel } from '../utils/date'
import { formatMoney } from '../utils/format'

const messages = ['完成一点点，也是在前进。', '慢慢来，你正在成为更好的自己。', '今天只需要做好眼前这一件事。', '不必完美，温柔地继续就很好。']

const taskList: { id: TaskId; label: string; hint: string; icon: typeof BriefcaseBusiness; color: string }[] = [
  { id: 'work', label: '跨境电商', hint: '上架新品，靠近目标', icon: BriefcaseBusiness, color: 'bg-sky-100 text-sky-600' },
  { id: 'thesis', label: '毕设', hint: '写下一个小段落', icon: GraduationCap, color: 'bg-violet-100 text-violet-500' },
  { id: 'english', label: '英语', hint: '给未来多一点积累', icon: Languages, color: 'bg-teal-100 text-teal-600' },
]

const habits: { id: HabitId; label: string; icon: typeof Coffee }[] = [
  { id: 'breakfast', label: '早餐', icon: Coffee },
  { id: 'lunch', label: '午餐', icon: Utensils },
  { id: 'dinner', label: '晚餐', icon: MoonStar },
  { id: 'water', label: '喝水 8 杯', icon: Droplets },
  { id: 'brush', label: '睡前刷牙', icon: HeartPulse },
]

const greeting = () => {
  const hour = new Date().getHours()
  if (hour < 11) return '早上好'
  if (hour < 14) return '中午好'
  if (hour < 19) return '下午好'
  return '晚上好'
}

export function DashboardPage({ onNavigate, onFocus }: { onNavigate: (page: Page) => void; onFocus: () => void }) {
  const { today, data, toggleTask, toggleHabit } = useDashboard()
  const [showConfetti, setShowConfetti] = useState(false)
  const lastCount = useRef(today.ecommerceCount)
  const message = useMemo(() => messages[new Date().getDate() % messages.length], [])
  const totalSpent = today.expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const completedHabits = Object.values(today.habits).filter(Boolean).length

  useEffect(() => {
    if (today.ecommerceCount >= 50 && lastCount.current < 50) {
      setShowConfetti(true)
      window.setTimeout(() => setShowConfetti(false), 1800)
    }
    lastCount.current = today.ecommerceCount
  }, [today.ecommerceCount])

  return (
    <div className="space-y-7">
      <Confetti show={showConfetti} />
      <header className="px-1 pt-1">
        <div className="flex items-center justify-between"><p className="text-sm font-medium text-sky-500">{getDateLabel()}</p><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-amber-400 shadow-sm"><SunMedium size={18} /></span></div>
        <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-slate-800">👋 {greeting()}</h1>
        <p className="mt-2 max-w-[280px] text-sm leading-6 text-slate-500">{message}</p>
      </header>

      <section>
        <SectionHeader eyebrow="TODAY'S FOCUS" title="今日最重要" />
        <Card className="!p-2">
          {taskList.map((task, index) => {
            const Icon = task.icon
            const done = today.tasks[task.id]
            return (
              <motion.button whileTap={{ scale: 0.985 }} key={task.id} onClick={() => toggleTask(task.id)} className={`flex w-full items-center gap-3 rounded-[17px] p-3 text-left transition ${done ? 'bg-sky-50/70' : 'hover:bg-slate-50'}`}>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${task.color}`}><Icon size={19} /></span>
                <span className="min-w-0 flex-1"><span className={`block text-sm font-semibold ${done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.label}</span><small className="mt-0.5 block truncate text-xs text-slate-400">{task.hint}</small></span>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${done ? 'border-sky-500 bg-sky-500 text-white' : 'border-slate-200 bg-white text-transparent'}`}><Check size={14} strokeWidth={3} /></span>
                {index < 2 && <span className="sr-only">任务 {index + 1}</span>}
              </motion.button>
            )
          })}
        </Card>
      </section>

      <section>
        <SectionHeader eyebrow="GENTLE PROGRESS" title="今天的进度" />
        <div className="space-y-3">
          <Card onClick={() => onNavigate('work')} className="overflow-hidden !p-5">
            <div className="flex items-center justify-between"><div><span className="flex items-center gap-2 text-sm font-semibold text-slate-700"><BriefcaseBusiness size={17} className="text-sky-500" />跨境电商</span><p className="mt-2 text-xs text-slate-400">每天上架 50 个产品</p><p className="mt-4 text-sm text-slate-500">今天进度 <strong className="ml-1 text-lg text-slate-800">{today.ecommerceCount} <span className="text-sm font-normal text-slate-400">/ 50</span></strong></p></div><CircularProgress value={today.ecommerceCount} max={50} label={`${Math.round(Math.min(today.ecommerceCount / 50, 1) * 100)}%`} sublabel={today.ecommerceCount >= 50 ? '太棒了！' : '慢慢来'} /></div>
          </Card>
          <div className="grid grid-cols-2 gap-3">
            <Card onClick={() => onNavigate('study')} className="!p-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-500"><GraduationCap size={16} /></span><p className="mt-4 text-sm font-semibold text-slate-700">毕设</p><p className="mt-1 text-xs text-slate-400">学习时长</p><p className="mt-2 text-lg font-semibold text-slate-800">{(today.thesisMinutes / 60).toFixed(1)} <span className="text-xs font-normal text-slate-400">/ 4 小时</span></p><ProgressBar value={today.thesisMinutes} max={240} className="mt-3" /></Card>
            <Card onClick={() => onNavigate('study')} className="!p-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 text-teal-600"><Languages size={16} /></span><p className="mt-4 text-sm font-semibold text-slate-700">英语</p><p className="mt-1 text-xs text-slate-400">每日 30 分钟</p><p className="mt-2 text-lg font-semibold text-slate-800">{today.englishMinutes} <span className="text-xs font-normal text-slate-400">/ 30 min</span></p><ProgressBar value={today.englishMinutes} max={30} className="mt-3" /></Card>
          </div>
        </div>
      </section>

      <section>
        <SectionHeader eyebrow="TAKE CARE" title="健康" action={<span className="text-xs text-slate-400">{completedHabits}/5</span>} />
        <Card className="!p-2">
          <div className="grid grid-cols-5 gap-1">
            {habits.map((habit) => {
              const Icon = habit.icon
              const done = today.habits[habit.id]
              return <motion.button whileTap={{ scale: 0.92 }} key={habit.id} onClick={() => toggleHabit(habit.id)} className="flex flex-col items-center gap-2 rounded-2xl px-1 py-3 text-center"><span className={`flex h-10 w-10 items-center justify-center rounded-full transition ${done ? 'bg-sky-500 text-white shadow-md shadow-sky-200' : 'bg-sky-50 text-sky-500'}`}>{done ? <Check size={18} strokeWidth={3} /> : <Icon size={18} />}</span><span className={`text-[10px] leading-4 ${done ? 'text-sky-600' : 'text-slate-500'}`}>{habit.label}</span></motion.button>
            })}
          </div>
        </Card>
      </section>

      <section>
        <SectionHeader eyebrow="MONEY MATTERS" title="存钱" action={<button onClick={() => onNavigate('finance')} className="flex items-center text-xs text-sky-600">查看明细 <ChevronRight size={14} /></button>} />
        <Card>
          <div className="flex items-start justify-between"><div><p className="flex items-center gap-2 text-sm font-semibold text-slate-700"><CircleDollarSign size={18} className="text-amber-400" />本月存钱目标</p><p className="mt-3 text-2xl font-semibold tracking-tight text-slate-800">{formatMoney(data.savingsGoal)}</p></div><div className="rounded-2xl bg-amber-50 px-3 py-2 text-right"><p className="text-[10px] text-amber-500">已完成</p><p className="mt-1 text-sm font-semibold text-amber-600">{formatMoney(data.savingsAmount)}</p></div></div>
          <ProgressBar value={data.savingsAmount} max={data.savingsGoal} className="mt-5" />
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-sky-50/70 px-4 py-3"><span className="text-xs text-slate-500">今日消费</span><span className="text-sm font-semibold text-slate-700">{formatMoney(totalSpent)}</span></div>
        </Card>
      </section>

      <motion.button whileTap={{ scale: 0.98 }} onClick={onFocus} className="flex w-full items-center justify-center gap-2 rounded-[22px] bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(73,178,224,0.28)]"><Sparkles size={19} />开始专注</motion.button>
      {today.ecommerceCount >= 50 && <div className="flex items-center justify-center gap-2 text-sm text-emerald-600"><CheckCircle2 size={16} />今天的上架目标已完成</div>}
    </div>
  )
}
