import { addDaysToKey, dayKey } from './progress'

export type StreakStatus = 'empty' | 'live' | 'at-risk' | 'ended'
export type StreakDayState = 'played' | 'today' | 'missed'

export interface StreakDay {
  key: string
  label: string
  dateLabel: string
  active: boolean
  isToday: boolean
  state: StreakDayState
  ariaLabel: string
}

export interface StreakWeek {
  status: StreakStatus
  days: StreakDay[]
  total: number
  message: string
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day, 12, 0, 0, 0)
}

function dayWord(count: number): string {
  return `${count}-day`
}

function statusFor(lastPlayedDay: string | null, count: number, today: string): StreakStatus {
  if (!lastPlayedDay || count <= 0) return 'empty'
  if (lastPlayedDay >= today) return 'live'
  if (lastPlayedDay === addDaysToKey(today, -1)) return 'at-risk'
  return 'ended'
}

function messageFor(status: StreakStatus, total: number): string {
  if (status === 'empty') return 'Start your streak: play a game today.'
  if (status === 'live') return `You are on a ${dayWord(total)} streak. Keep it going.`
  if (status === 'at-risk') {
    return `Your ${dayWord(total)} streak is at risk. Play today to keep it.`
  }
  return `Last streak: ${total} ${total === 1 ? 'day' : 'days'}. Start a new one today.`
}

/**
 * Pure presentation helper: builds the last seven days ending today.
 * It never mutates the account. A stale chain is reported as ended, never live.
 */
export function buildStreakWeek(
  streak: { count: number; lastPlayedDay: string | null },
  today: string = dayKey()
): StreakWeek {
  const count = Math.max(0, Math.floor(streak.count))
  const status = statusFor(streak.lastPlayedDay, count, today)
  const chainStart = streak.lastPlayedDay ? addDaysToKey(streak.lastPlayedDay, -(count - 1)) : null

  const days: StreakDay[] = []
  for (let offset = 6; offset >= 0; offset -= 1) {
    const key = addDaysToKey(today, -offset)
    const date = parseKey(key)
    const isToday = key === today
    const active =
      status !== 'empty' && Boolean(streak.lastPlayedDay) && key >= (chainStart ?? '') && key <= streak.lastPlayedDay!
    const label = WEEKDAYS[date.getDay()]
    const dateLabel = `${date.getDate()} ${MONTHS[date.getMonth()]}`
    const state: StreakDayState = active ? 'played' : isToday ? 'today' : 'missed'
    days.push({
      key,
      label,
      dateLabel,
      active,
      isToday,
      state,
      ariaLabel: `${WEEKDAYS[date.getDay()]} ${dateLabel}${active ? ', played' : isToday ? ', today' : ''}`
    })
  }

  return { status, days, total: count, message: messageFor(status, count) }
}
