import type { ReactNode } from 'react'
import { BarChart3, BookOpen, BriefcaseBusiness, CalendarCheck2, GraduationCap, Languages, PiggyBank } from 'lucide-react'
import { Card, SectionHeader } from '../components/Card'
import { useDashboard } from '../store/useDashboard'
import { dateRange, getDay, weekdayLabel } from '../utils/date'
import { formatHours, formatMoney } from '../utils/format'

export function StatsPage() {
  const { data } = useDashboard()
  const days = Object.values(data.days)
  const totals = {
    work: days.reduce((sum, day) => sum + day.ecommerceCount, 0),
    thesis: days.reduce((sum, day) => sum + day.thesisMinutes, 0),
    english: days.reduce((sum, day) => sum + day.englishMinutes, 0),
    checkedIn: days.filter((day) => Object.values(day.habits).some(Boolean)).length,
  }
  let streak = 0
  for (const date of [...dateRange(365)].reverse()) {
    const day = getDay(data, date)
    if (Object.values(day.habits).filter(Boolean).length >= 3 || day.tasks.work || day.tasks.thesis || day.tasks.english) streak += 1
    else break
  }
  const week = dateRange(7).map((date) => { const day = getDay(data, date); return { date, value: (day.ecommerceCount / 50 + day.thesisMinutes / 240 + day.englishMinutes / 30) / 3 } })
  const max = Math.max(...week.map((day) => day.value), 1)
  return (
    <div className="space-y-7"><header className="px-1"><p className="text-xs font-medium tracking-[0.16em] text-sky-500">YOUR LITTLE WINS</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-800">数据统计</h1><p className="mt-2 text-sm leading-6 text-slate-500">每一点积累，都在悄悄变成你的底气。</p></header><section><SectionHeader title="累计成果" eyebrow="ALL THE WAY" /><div className="grid grid-cols-2 gap-3"><StatCard icon={<BriefcaseBusiness size={19} />} color="sky" label="累计上架" value={`${totals.work} 个`} /><StatCard icon={<GraduationCap size={19} />} color="violet" label="毕设累计" value={formatHours(totals.thesis)} /><StatCard icon={<Languages size={19} />} color="teal" label="英语累计" value={formatHours(totals.english)} /><StatCard icon={<PiggyBank size={19} />} color="amber" label="累计储蓄" value={formatMoney(data.savingsAmount)} /></div></section><section><SectionHeader title="坚持的轨迹" eyebrow="KEEP GOING" /><Card><div className="flex items-center justify-between"><div><p className="text-xs text-slate-400">连续打卡天数</p><p className="mt-1 text-3xl font-semibold text-slate-800">{streak} <span className="text-sm font-normal text-slate-400">天</span></p></div><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-400"><CalendarCheck2 size={23} /></span></div><div className="mt-5 flex gap-1.5">{dateRange(14).map((date) => { const day = getDay(data, date); const active = Object.values(day.habits).some(Boolean) || Object.values(day.tasks).some(Boolean); return <span title={date} key={date} className={`h-7 flex-1 rounded-md ${active ? 'bg-sky-400' : 'bg-sky-50'}`} /> })}</div><p className="mt-3 text-xs text-slate-400">每天给自己一个小小的完成，就值得记录。</p></Card></section><section><SectionHeader title="本周执行力" eyebrow="LAST 7 DAYS" /><Card><div className="flex h-40 items-end justify-between gap-2">{week.map((day) => <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="flex h-28 w-full items-end rounded-t-lg bg-sky-50"><div className="w-full rounded-t-lg bg-gradient-to-t from-sky-400 to-cyan-300" style={{ height: `${Math.max(day.value / max * 100, day.value ? 8 : 0)}%` }} /></div><span className="text-[10px] text-slate-400">{weekdayLabel(day.date)}</span></div>)}</div><div className="mt-4 flex items-center gap-2 text-xs text-slate-400"><BarChart3 size={14} className="text-sky-400" />工作、毕设和英语的综合完成度</div></Card></section><Card className="bg-gradient-to-r from-sky-50 to-white"><div className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sky-500 shadow-sm"><BookOpen size={18} /></span><p className="text-sm leading-6 text-slate-600">数据不会催促你，它只是轻轻告诉你：你已经走了这么远。</p></div></Card></div>
  )
}

function StatCard({ icon, color, label, value }: { icon: ReactNode; color: 'sky' | 'violet' | 'teal' | 'amber'; label: string; value: string }) {
  const colorClass = { sky: 'bg-sky-100 text-sky-500', violet: 'bg-violet-100 text-violet-500', teal: 'bg-teal-100 text-teal-600', amber: 'bg-amber-100 text-amber-500' }[color]
  return <Card className="!p-4"><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${colorClass}`}>{icon}</span><p className="mt-4 text-xs text-slate-400">{label}</p><p className="mt-1 text-lg font-semibold tracking-tight text-slate-700">{value}</p></Card>
}
