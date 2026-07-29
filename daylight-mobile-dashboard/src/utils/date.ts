import type { AppData, DayData } from '../types'

const toLocalDateKey = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const todayKey = () => toLocalDateKey(new Date())

export const getDateLabel = () =>
  new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date())

export const emptyDay = (): DayData => ({
  tasks: { work: false, thesis: false, english: false },
  ecommerceCount: 0,
  thesisMinutes: 0,
  englishMinutes: 0,
  englishWords: 0,
  habits: { breakfast: false, lunch: false, dinner: false, water: false, brush: false },
  expenses: [],
  focusSessions: 0,
})

export const getDay = (data: AppData, date = todayKey()) => data.days[date] ?? emptyDay()

export const dateRange = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (count - 1 - index))
    return toLocalDateKey(date)
  })

export const weekdayLabel = (date: string) => new Intl.DateTimeFormat('zh-CN', { weekday: 'short' }).format(new Date(`${date}T12:00:00`)).replace('周', '')

export const currentMonthPrefix = () => todayKey().slice(0, 7)
