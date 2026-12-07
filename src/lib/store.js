const KEY = 'soraningo-state-v1'

export const defaultState = () => ({
  started: false,
  courseId: null,
  xp: 0,
  gems: 250,
  hearts: 5,
  streak: 0,
  lastDay: null,
  sound: true,
  daily: { date: null, xp: 0 },
  progress: {},
})

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw)
    return { ...defaultState(), ...parsed, progress: parsed.progress || {} }
  } catch {
    return defaultState()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable */
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  return defaultState()
}

export function dayStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`
}

export function todayStr() {
  return dayStr(new Date())
}

export function yesterdayStr() {
  return dayStr(new Date(Date.now() - 86400000))
}
