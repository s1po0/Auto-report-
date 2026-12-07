import { todayStr } from './store'

export const DAILY_GOAL = 50

export const QUESTS = [
  { id: 'q20', value: 20, title: '٢٠ خاڵ بەرەوە' },
  { id: 'q50', value: 50, title: '٥٠ خاڵ بەرەوە' },
  { id: 'q100', value: 100, title: '١٠٠ خاڵ بەرەوە' },
  { id: 'q200', value: 200, title: '٢٠٠ خاڵ بەرەوە' },
]

export function dailyXp(state) {
  return state.daily?.date === todayStr() ? state.daily.xp || 0 : 0
}
