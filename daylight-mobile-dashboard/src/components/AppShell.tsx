import { motion } from 'framer-motion'
import { BarChart3, BookOpen, BriefcaseBusiness, CircleDollarSign, Home, Moon, NotebookPen } from 'lucide-react'
import type { Page } from '../types'

const navigation: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '今天', icon: Home },
  { id: 'work', label: '工作', icon: BriefcaseBusiness },
  { id: 'study', label: '学习', icon: BookOpen },
  { id: 'finance', label: '财务', icon: CircleDollarSign },
  { id: 'review', label: '复盘', icon: NotebookPen },
  { id: 'stats', label: '数据', icon: BarChart3 },
]

export function AppShell({ page, setPage, children }: { page: Page; setPage: (page: Page) => void; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#e9f7ff_0%,_#f8fcff_42%,_#f6f7fb_100%)] text-slate-700">
      <div className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-6">
        <main>{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-around rounded-[24px] border border-white/85 bg-white/90 px-1 py-2 shadow-[0_8px_30px_rgba(78,142,184,0.18)] backdrop-blur-xl">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = page === item.id
            return (
              <button key={item.id} onClick={() => setPage(item.id)} className={`relative flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-medium transition ${active ? 'text-sky-600' : 'text-slate-400'}`}>
                {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-2xl bg-sky-50" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <Icon size={18} strokeWidth={active ? 2.4 : 1.9} className="relative" />
                <span className="relative">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export function SoftThemeHint() {
  return <span title="深色模式即将到来" className="flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white/70 text-slate-400"><Moon size={16} /></span>
}
