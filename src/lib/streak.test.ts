import { describe, expect, it } from 'vitest'
import { addDaysToKey } from './progress'
import { buildStreakWeek } from './streak'

const TODAY = '2026-12-03'

describe('buildStreakWeek', () => {
  it('returns seven days ending today and an empty state', () => {
    const week = buildStreakWeek({ count: 0, lastPlayedDay: null }, TODAY)
    expect(week.status).toBe('empty')
    expect(week.days).toHaveLength(7)
    expect(week.days[6].key).toBe(TODAY)
    expect(week.days[6].isToday).toBe(true)
    expect(week.days.every((day) => !day.active)).toBe(true)
    expect(week.message).toMatch(/start your streak/i)
  })

  it('marks a live chain ending today', () => {
    const week = buildStreakWeek({ count: 3, lastPlayedDay: TODAY }, TODAY)
    expect(week.status).toBe('live')
    expect(week.total).toBe(3)
    expect(week.days.slice(4).map((day) => day.active)).toEqual([true, true, true])
    expect(week.message).toContain('3-day streak')
  })

  it('marks a chain that ended yesterday as at risk', () => {
    const week = buildStreakWeek({ count: 3, lastPlayedDay: addDaysToKey(TODAY, -1) }, TODAY)
    expect(week.status).toBe('at-risk')
    expect(week.days[6].active).toBe(false)
    expect(week.days[6].state).toBe('today')
    expect(week.days.slice(3, 6).map((day) => day.active)).toEqual([true, true, true])
    expect(week.message).toContain('at risk')
  })

  it('does not present a stale chain as live', () => {
    const week = buildStreakWeek({ count: 3, lastPlayedDay: addDaysToKey(TODAY, -3) }, TODAY)
    expect(week.status).toBe('ended')
    expect(week.days[6].active).toBe(false)
    expect(week.days.filter((day) => day.active)).toHaveLength(3)
    expect(week.total).toBe(3)
    expect(week.message).toBe('Last streak: 3 days. Start a new one today.')
  })

  it('fills all seven cells but keeps the stored total for a long streak', () => {
    const week = buildStreakWeek({ count: 10, lastPlayedDay: TODAY }, TODAY)
    expect(week.status).toBe('live')
    expect(week.total).toBe(10)
    expect(week.days.every((day) => day.active)).toBe(true)
    expect(week.message).toContain('10-day streak')
  })

  it('gives every cell a short label and an accessible label', () => {
    const week = buildStreakWeek({ count: 1, lastPlayedDay: TODAY }, TODAY)
    expect(week.days[6].label).toBe('Thu')
    expect(week.days[6].dateLabel).toBe('3 Dec')
    expect(week.days[6].ariaLabel).toContain('played')
  })
})
