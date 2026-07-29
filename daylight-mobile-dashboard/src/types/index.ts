export type TaskId = 'work' | 'thesis' | 'english'
export type HabitId = 'breakfast' | 'lunch' | 'dinner' | 'water' | 'brush'
export type ExpenseCategory = '早餐' | '午餐' | '晚餐' | '其它'

export interface Expense {
  id: string
  category: ExpenseCategory
  amount: number
  note?: string
  createdAt: string
}

export interface Review {
  happy: string
  procrastinated: string
  tomorrow: string
  mood: number
  savedAt: string
}

export interface DayData {
  tasks: Record<TaskId, boolean>
  ecommerceCount: number
  thesisMinutes: number
  englishMinutes: number
  englishWords: number
  habits: Record<HabitId, boolean>
  expenses: Expense[]
  focusSessions: number
  review?: Review
}

export interface AppData {
  version: 1
  savingsGoal: number
  savingsAmount: number
  monthlyBudget: number
  days: Record<string, DayData>
}

export type Page = 'home' | 'work' | 'study' | 'finance' | 'review' | 'stats'
