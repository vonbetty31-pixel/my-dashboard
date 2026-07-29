import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { AppData, DayData, Expense, ExpenseCategory, HabitId, Review, TaskId } from '../types'
import { emptyDay, getDay, todayKey } from '../utils/date'

const STORAGE_KEY = 'daylight-dashboard-v1'

const initialData: AppData = {
  version: 1,
  savingsGoal: 3000,
  savingsAmount: 1800,
  monthlyBudget: 5000,
  days: {},
}

interface DashboardContextValue {
  data: AppData
  today: DayData
  updateToday: (recipe: (day: DayData) => DayData) => void
  toggleTask: (task: TaskId) => void
  toggleHabit: (habit: HabitId) => void
  incrementWork: (amount: number) => void
  addStudyMinutes: (kind: 'thesisMinutes' | 'englishMinutes', amount: number) => void
  addEnglishWords: (amount: number) => void
  addExpense: (category: ExpenseCategory, amount: number, note?: string) => void
  saveReview: (review: Review) => void
  addFocusSession: (kind: TaskId) => void
  updateFinance: (field: 'savingsGoal' | 'savingsAmount' | 'monthlyBudget', value: number) => void
}

const DashboardContext = createContext<DashboardContextValue | null>(null)

function loadData(): AppData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return initialData
    const parsed = JSON.parse(saved) as Partial<AppData>
    return { ...initialData, ...parsed, days: parsed.days ?? {} }
  } catch {
    return initialData
  }
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(loadData)
  const date = todayKey()
  const today = getDay(data, date)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const updateToday = (recipe: (day: DayData) => DayData) => {
    setData((current) => ({
      ...current,
      days: { ...current.days, [date]: recipe(current.days[date] ?? emptyDay()) },
    }))
  }

  const value = useMemo<DashboardContextValue>(() => ({
    data,
    today,
    updateToday,
    toggleTask: (task) => updateToday((day) => ({ ...day, tasks: { ...day.tasks, [task]: !day.tasks[task] } })),
    toggleHabit: (habit) => updateToday((day) => ({ ...day, habits: { ...day.habits, [habit]: !day.habits[habit] } })),
    incrementWork: (amount) => updateToday((day) => ({ ...day, ecommerceCount: Math.max(0, day.ecommerceCount + amount) })),
    addStudyMinutes: (kind, amount) => updateToday((day) => ({ ...day, [kind]: Math.max(0, day[kind] + amount) })),
    addEnglishWords: (amount) => updateToday((day) => ({ ...day, englishWords: Math.max(0, day.englishWords + amount) })),
    addExpense: (category, amount, note) => updateToday((day) => ({
      ...day,
      expenses: [...day.expenses, { id: crypto.randomUUID(), category, amount, note, createdAt: new Date().toISOString() } as Expense],
    })),
    saveReview: (review) => updateToday((day) => ({ ...day, review })),
    addFocusSession: (kind) => updateToday((day) => ({
      ...day,
      focusSessions: day.focusSessions + 1,
      tasks: { ...day.tasks, [kind]: true },
    })),
    updateFinance: (field, financeValue) => setData((current) => ({ ...current, [field]: Math.max(0, financeValue) })),
  }), [data, today])

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) throw new Error('useDashboard must be used inside DashboardProvider')
  return context
}
