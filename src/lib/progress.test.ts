import { describe, expect, it } from 'vitest'
import { BUDGET_LEVELS } from '../data/content'
import {
  addDaysToKey,
  completeBudgetLevel,
  completeQuiz,
  cumulativeXpForLevel,
  dayKey,
  emptyProgress,
  levelProgress,
  resetProgress,
  updateStreak,
  validateBudget,
  xpToNextLevel
} from './progress'
import type { Account } from '../types'

function makeAccount(): Account {
  return {
    id: 'test-account',
    username: 'tester',
    usernameLower: 'tester',
    salt: 'salt',
    hash: 'hash',
    createdAt: '2026-01-01T00:00:00.000Z',
    profile: { available: true, location: '', status: '' },
    progress: emptyProgress()
  }
}

describe('XP curve', () => {
  it('adds 50 XP to each level requirement', () => {
    expect(xpToNextLevel(1)).toBe(100)
    expect(xpToNextLevel(2)).toBe(150)
    expect(xpToNextLevel(3)).toBe(200)
    expect(cumulativeXpForLevel(1)).toBe(0)
    expect(cumulativeXpForLevel(2)).toBe(100)
    expect(cumulativeXpForLevel(3)).toBe(250)
    expect(cumulativeXpForLevel(4)).toBe(450)
  })

  it('maps total XP to level and in-level progress', () => {
    expect(levelProgress(0)).toEqual({ level: 1, intoLevel: 0, needed: 100 })
    expect(levelProgress(99)).toEqual({ level: 1, intoLevel: 99, needed: 100 })
    expect(levelProgress(100)).toEqual({ level: 2, intoLevel: 0, needed: 150 })
    expect(levelProgress(300)).toEqual({ level: 3, intoLevel: 50, needed: 200 })
  })
})

describe('streak', () => {
  it('starts at one after a first play', () => {
    expect(updateStreak({ count: 0, lastPlayedDay: null }, '2026-03-02')).toEqual({
      count: 1,
      lastPlayedDay: '2026-03-02',
      advanced: true
    })
  })

  it('does not advance twice in the same day', () => {
    expect(updateStreak({ count: 3, lastPlayedDay: '2026-03-02' }, '2026-03-02')).toEqual({
      count: 3,
      lastPlayedDay: '2026-03-02',
      advanced: false
    })
  })

  it('advances after consecutive days', () => {
    expect(updateStreak({ count: 3, lastPlayedDay: '2026-03-01' }, '2026-03-02')).toEqual({
      count: 4,
      lastPlayedDay: '2026-03-02',
      advanced: true
    })
  })

  it('resets after a missed day', () => {
    expect(updateStreak({ count: 6, lastPlayedDay: '2026-02-20' }, '2026-03-02')).toEqual({
      count: 1,
      lastPlayedDay: '2026-03-02',
      advanced: true
    })
  })

  it('handles month and year boundaries', () => {
    expect(addDaysToKey('2026-03-01', -1)).toBe('2026-02-28')
    expect(addDaysToKey('2026-12-31', 1)).toBe('2027-01-01')
    expect(dayKey(new Date(2026, 6, 4, 12))).toBe('2026-07-04')
  })
})

describe('quiz completion', () => {
  it('awards correct answers, completion, streak, first-game and badge XP', () => {
    const { account, summary } = completeQuiz(
      makeAccount(),
      'generalKnowledge',
      { correct: 7, total: 10 },
      '2026-03-02',
      '2026-03-02T10:00:00.000Z'
    )

    expect(account.progress.xp).toBe(175)
    expect(account.progress.stats.generalKnowledge).toEqual({ bestScore: 7, plays: 1 })
    expect(account.progress.streak.count).toBe(1)
    expect(account.progress.firstGameBonus).toBe(true)
    expect(account.progress.badges['getting-started']).toBe('2026-03-02T10:00:00.000Z')
    expect(summary.newBadges.map((badge) => badge.id)).toEqual(['getting-started'])
    expect(summary.xpEarned).toBe(175)
    expect(summary.levelBefore).toBe(1)
    expect(summary.levelAfter).toBe(2)
  })

  it('unlocks On a Roll when a run reaches a three-day streak', () => {
    const account = makeAccount()
    account.progress.firstGameBonus = true
    account.progress.streak = { count: 2, lastPlayedDay: '2026-03-01' }

    const result = completeQuiz(
      account,
      'quickTimeChoice',
      { correct: 5, total: 10, timeBonus: 8 },
      '2026-03-02',
      '2026-03-02T10:00:00.000Z'
    )

    expect(result.account.progress.streak.count).toBe(3)
    expect(result.account.progress.badges['on-a-roll']).toBeDefined()
    expect(result.summary.newBadges.map((badge) => badge.id)).toContain('on-a-roll')
    expect(result.account.progress.stats.quickTimeChoice.bestScore).toBe(5)
  })

  it('keeps the best score rather than the latest score', () => {
    const account = makeAccount()
    account.progress.stats.generalKnowledge = { bestScore: 9, plays: 2 }

    const result = completeQuiz(account, 'generalKnowledge', { correct: 4, total: 10 }, '2026-03-02')

    expect(result.account.progress.stats.generalKnowledge.bestScore).toBe(9)
    expect(result.summary.bestScore).toBe(9)
  })
})

describe('budget validation', () => {
  const level = BUDGET_LEVELS.find((item) => item.id === 11)!
  const valid = {
    food: 2500,
    fun: 300,
    clothing: 200,
    savings: 100
  }

  it('accepts a fully assigned budget with all minimums met', () => {
    const available = level.income - level.fixed.reduce((sum, item) => sum + item.amount, 0)
    const remaining = available - Object.values(valid).reduce((sum, value) => sum + value, 0)
    expect(validateBudget(level.id, { levelId: level.id, allocated: valid, remaining }, BUDGET_LEVELS)).toBeNull()
  })

  it('rejects money that has not been assigned', () => {
    const message = validateBudget(
      level.id,
      { levelId: level.id, allocated: valid, remaining: 50 },
      BUDGET_LEVELS
    )
    expect(message).toContain('Assign every rand')
  })

  it('rejects a category below its minimum', () => {
    const allocated = { ...valid, food: 100, savings: 2500 }
    const message = validateBudget(level.id, { levelId: level.id, allocated, remaining: 0 }, BUDGET_LEVELS)
    expect(message).toContain('Food needs at least')
  })

  it('rejects savings below the target', () => {
    const allocated = { ...valid, food: 2600, savings: 0 }
    const message = validateBudget(level.id, { levelId: level.id, allocated, remaining: 0 }, BUDGET_LEVELS)
    expect(message).toContain('at least')
  })
})

describe('budget completion', () => {
  it('unlocks the next level and awards XP the first time only', () => {
    const first = completeBudgetLevel(makeAccount(), 11, '2026-03-02', '2026-03-02T10:00:00.000Z')
    expect(first.account.progress.budget.cleared).toEqual([11])
    expect(first.account.progress.budget.currentLevel).toBe(12)
    expect(first.account.progress.xp).toBe(110)
    expect(first.summary.nextLevel).toBe(12)

    const replay = completeBudgetLevel(first.account, 11, '2026-03-02', '2026-03-02T11:00:00.000Z')
    expect(replay.account.progress.budget.cleared).toEqual([11])
    expect(replay.account.progress.xp).toBe(110)
    expect(replay.summary.xpEarned).toBe(0)
  })

  it('awards Rainy Day for level 14 and Budget Boss for level 16', () => {
    const account = makeAccount()
    account.progress.firstGameBonus = true
    account.progress.streak = { count: 3, lastPlayedDay: '2026-03-02' }
    account.progress.stats.generalKnowledge = { bestScore: 5, plays: 1 }
    account.progress.stats.quickTimeChoice = { bestScore: 8, plays: 1 }
    account.progress.budget.cleared = [11, 12, 13]
    account.progress.budget.currentLevel = 14

    const rainy = completeBudgetLevel(account, 14, '2026-03-02', '2026-03-02T10:00:00.000Z')
    expect(rainy.account.progress.badges['rainy-day']).toBeDefined()

    rainy.account.progress.budget.cleared = [11, 12, 13, 14, 15]
    const boss = completeBudgetLevel(rainy.account, 16, '2026-03-02', '2026-03-02T11:00:00.000Z')
    expect(boss.account.progress.badges['budget-boss']).toBeDefined()
    expect(boss.account.progress.badges['all-rounder']).toBeDefined()
    expect(boss.account.progress.badges['on-a-roll']).toBeDefined()
    expect(boss.account.progress.badges['quick-thinker']).toBeDefined()
    expect(boss.summary.nextLevel).toBeNull()
  })
})

describe('reset', () => {
  it('clears progress but keeps the account identity', () => {
    const account = makeAccount()
    account.progress.xp = 500
    account.progress.badges['getting-started'] = '2026-01-01T00:00:00.000Z'
    const reset = resetProgress(account)
    expect(reset.username).toBe('tester')
    expect(reset.progress.xp).toBe(0)
    expect(reset.progress.badges).toEqual({})
    expect(reset.progress.streak.count).toBe(0)
    expect(reset.progress.budget.currentLevel).toBe(11)
  })
})
