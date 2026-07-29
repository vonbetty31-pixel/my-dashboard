import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppShell } from './components/AppShell'
import { FocusModal } from './components/FocusModal'
import { DashboardPage } from './pages/DashboardPage'
import { FinancePage } from './pages/FinancePage'
import { ReviewPage } from './pages/ReviewPage'
import { StatsPage } from './pages/StatsPage'
import { StudyPage } from './pages/StudyPage'
import { WorkPage } from './pages/WorkPage'
import { DashboardProvider } from './store/useDashboard'
import type { Page } from './types'

function DashboardApp() {
  const [page, setPage] = useState<Page>('home')
  const [focusOpen, setFocusOpen] = useState(false)
  let content: ReactNode
  switch (page) {
    case 'home': content = <DashboardPage onNavigate={setPage} onFocus={() => setFocusOpen(true)} />; break
    case 'work': content = <WorkPage />; break
    case 'study': content = <StudyPage />; break
    case 'finance': content = <FinancePage />; break
    case 'review': content = <ReviewPage />; break
    case 'stats': content = <StatsPage />; break
  }
  return <AppShell page={page} setPage={setPage}><AnimatePresence mode="wait"><motion.div key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2, ease: 'easeOut' }}>{content}</motion.div></AnimatePresence><FocusModal open={focusOpen} onClose={() => setFocusOpen(false)} /></AppShell>
}

export default function App() {
  return <DashboardProvider><DashboardApp /></DashboardProvider>
}
