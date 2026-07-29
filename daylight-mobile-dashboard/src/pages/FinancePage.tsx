import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CircleDollarSign, Coffee, Plus, ReceiptText, Utensils, WalletCards } from 'lucide-react'
import { Card, SectionHeader } from '../components/Card'
import { ProgressBar } from '../components/ProgressBar'
import { useDashboard } from '../store/useDashboard'
import type { ExpenseCategory } from '../types'
import { currentMonthPrefix } from '../utils/date'
import { formatMoney } from '../utils/format'

const categories: { label: ExpenseCategory; icon: typeof Coffee; color: string }[] = [
  { label: '早餐', icon: Coffee, color: 'bg-amber-100 text-amber-500' },
  { label: '午餐', icon: Utensils, color: 'bg-orange-100 text-orange-500' },
  { label: '晚餐', icon: Utensils, color: 'bg-violet-100 text-violet-500' },
  { label: '其它', icon: ReceiptText, color: 'bg-sky-100 text-sky-500' },
]

export function FinancePage() {
  const { data, today, addExpense, updateFinance } = useDashboard()
  const [category, setCategory] = useState<ExpenseCategory>('早餐')
  const [amount, setAmount] = useState('')
  const monthExpenses = useMemo(() => Object.entries(data.days).filter(([date]) => date.startsWith(currentMonthPrefix())).flatMap(([, day]) => day.expenses), [data.days])
  const monthlySpent = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const todaySpent = today.expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const weeklySpent = Object.entries(data.days).filter(([date]) => { const item = new Date(`${date}T12:00:00`).getTime(); return Date.now() - item < 7 * 86400000 }).flatMap(([, day]) => day.expenses).reduce((sum, expense) => sum + expense.amount, 0)
  const byCategory = categories.map((item) => ({ ...item, amount: monthExpenses.filter((expense) => expense.category === item.label).reduce((sum, expense) => sum + expense.amount, 0) }))

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const parsed = Number(amount)
    if (!parsed || parsed < 0) return
    addExpense(category, parsed)
    setAmount('')
  }

  return (
    <div className="space-y-7">
      <header className="px-1"><p className="text-xs font-medium tracking-[0.16em] text-sky-500">MONEY SPACE</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-800">财务</h1><p className="mt-2 text-sm leading-6 text-slate-500">看见每一笔钱，心里会更踏实。</p></header>
      <Card className="overflow-hidden !p-0"><div className="bg-gradient-to-br from-sky-100 via-white to-amber-50 p-5"><div className="flex items-start justify-between"><div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sky-500 shadow-sm"><WalletCards size={20} /></span><p className="mt-4 text-xs text-slate-400">本月预算</p><p className="mt-1 text-2xl font-semibold text-slate-800">{formatMoney(data.monthlyBudget)}</p></div><div className="rounded-2xl bg-white/80 px-3 py-2 text-right"><p className="text-[10px] text-slate-400">已消费</p><p className="mt-1 text-sm font-semibold text-slate-700">{formatMoney(monthlySpent)}</p></div></div><ProgressBar value={monthlySpent} max={data.monthlyBudget} className="mt-5" /></div><div className="flex gap-2 p-4"><input inputMode="numeric" aria-label="本月预算" defaultValue={data.monthlyBudget} onBlur={(event) => updateFinance('monthlyBudget', Number(event.currentTarget.value))} className="min-w-0 flex-1 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 outline-none ring-slate-100 focus:ring-2" /><span className="self-center text-xs text-slate-400">修改预算后点击别处保存</span></div></Card>
      <section><SectionHeader title="储蓄目标" eyebrow="SAVE A LITTLE" /><Card><div className="flex items-center justify-between"><div><p className="text-xs text-slate-400">本月目标</p><p className="mt-1 text-xl font-semibold text-slate-800">{formatMoney(data.savingsGoal)}</p></div><div className="text-right"><p className="text-xs text-slate-400">已完成</p><p className="mt-1 text-xl font-semibold text-amber-500">{formatMoney(data.savingsAmount)}</p></div></div><ProgressBar value={data.savingsAmount} max={data.savingsGoal} className="mt-5" /><div className="mt-4 grid grid-cols-2 gap-2"><label className="text-xs text-slate-400">目标<input inputMode="numeric" defaultValue={data.savingsGoal} onBlur={(event) => updateFinance('savingsGoal', Number(event.currentTarget.value))} className="mt-1 block w-full rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 outline-none" /></label><label className="text-xs text-slate-400">已存<input inputMode="numeric" defaultValue={data.savingsAmount} onBlur={(event) => updateFinance('savingsAmount', Number(event.currentTarget.value))} className="mt-1 block w-full rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 outline-none" /></label></div></Card></section>
      <section><SectionHeader title="记录今日消费" eyebrow="TODAY'S SPENDING" /><Card><form onSubmit={submit}><div className="grid grid-cols-4 gap-2">{categories.map((item) => { const Icon = item.icon; const active = item.label === category; return <button type="button" key={item.label} onClick={() => setCategory(item.label)} className={`flex flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-[10px] transition ${active ? item.color : 'bg-slate-50 text-slate-400'}`}><Icon size={16} />{item.label}</button> })}</div><div className="mt-4 flex gap-2"><label className="flex min-w-0 flex-1 items-center rounded-xl bg-slate-50 px-3 text-slate-400"><span className="text-sm">¥</span><input value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="decimal" placeholder="金额" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-slate-700 outline-none" /></label><motion.button whileTap={{ scale: 0.95 }} type="submit" className="rounded-xl bg-sky-500 px-4 text-sm font-semibold text-white"><Plus className="mr-0.5 inline" size={16} />添加</motion.button></div></form><div className="mt-5 border-t border-slate-100 pt-4"><div className="mb-2 flex justify-between text-xs"><span className="text-slate-400">今日合计</span><strong className="text-slate-700">{formatMoney(todaySpent)}</strong></div>{today.expenses.length ? <div className="space-y-2">{today.expenses.slice().reverse().map((expense) => <div key={expense.id} className="flex justify-between text-sm"><span className="text-slate-500">{expense.category}</span><span className="font-medium text-slate-700">-{formatMoney(expense.amount)}</span></div>)}</div> : <p className="py-1 text-xs text-slate-400">还没有记录，今天从一笔小消费开始吧。</p>}</div></Card></section>
      <section><SectionHeader title="消费概览" eyebrow="A LOOK BACK" /><div className="grid grid-cols-2 gap-3"><Card className="!p-4"><p className="text-xs text-slate-400">今日消费</p><p className="mt-2 text-lg font-semibold text-slate-700">{formatMoney(todaySpent)}</p></Card><Card className="!p-4"><p className="text-xs text-slate-400">本周消费</p><p className="mt-2 text-lg font-semibold text-slate-700">{formatMoney(weeklySpent)}</p></Card></div><Card className="mt-3"><div className="flex items-center gap-5"><div className="relative h-24 w-24 shrink-0 rounded-full" style={{ background: `conic-gradient(#7cc9ee 0 ${(byCategory[0].amount / Math.max(monthlySpent, 1)) * 360}deg, #ffcf8a ${(byCategory[0].amount / Math.max(monthlySpent, 1)) * 360}deg ${((byCategory[0].amount + byCategory[1].amount) / Math.max(monthlySpent, 1)) * 360}deg, #c4b5fd ${((byCategory[0].amount + byCategory[1].amount) / Math.max(monthlySpent, 1)) * 360}deg ${((byCategory[0].amount + byCategory[1].amount + byCategory[2].amount) / Math.max(monthlySpent, 1)) * 360}deg, #e2e8f0 0)` }}><span className="absolute inset-3 rounded-full bg-white" /></div><div className="min-w-0 flex-1 space-y-2">{byCategory.map((item) => <div key={item.label} className="flex justify-between text-xs"><span className="text-slate-500">{item.label}</span><span className="font-medium text-slate-700">{formatMoney(item.amount)}</span></div>)}</div></div></Card></section>
    </div>
  )
}
