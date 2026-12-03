import { describe, expect, it } from 'vitest'
import { emptyProgress } from './progress'
import { recommendNextAction } from './recommend'
import type { Account } from '../types'

function makeAccount(patch: (progress: Account['progress']) => void): Account {
  const progress = emptyProgress()
  patch(progress)
  return {
    id: 'test-account',
    username: 'Test',
    usernameLower: 'test',
    salt: 'salt',
    hash: 'hash',
    createdAt: '2026-12-03T09:00:00.000Z',
    profile: { available: true, location: 'Cape Town', status: '' },
    progress
  }
}

describe('recommendNextAction', () => {
  it('starts a fresh account on General Knowledge', () => {
    const action = recommendNextAction(makeAccount(() => {}))
    expect(action.game).toBe('generalKnowledge')
    expect(action.path).toBe('/play/general-knowledge')
    expect(action.title).toBe('General Knowledge')
    expect(action.progress).toBe(0)
  })

  it('moves to Quick Time Choice after General Knowledge is played', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 2
      progress.stats.generalKnowledge.bestScore = 7
    })
    const action = recommendNextAction(account)
    expect(action.game).toBe('quickTimeChoice')
    expect(action.path).toBe('/play/quick-time-choice')
    expect(action.meta).toBe('Not played yet')
  })

  it('recommends the first uncleared budget level once both quizzes are played', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 1
      progress.stats.quickTimeChoice.plays = 1
    })
    const action = recommendNextAction(account)
    expect(action.game).toBe('budget')
    expect(action.path).toBe('/budget/11')
    expect(action.progress).toBe(0)
  })

  it('demo-style progress continues at budget level 13', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 3
      progress.stats.quickTimeChoice.plays = 2
      progress.budget.cleared = [11, 12]
      progress.budget.currentLevel = 13
    })
    const action = recommendNextAction(account)
    expect(action.path).toBe('/budget/13')
    expect(action.meta).toBe('2 of 6 levels cleared')
    expect(action.actionLabel).toBe('Continue level 13')
    expect(action.progress).toBe(33)
  })

  it('returns the least-played quiz when every budget level is cleared', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 3
      progress.stats.quickTimeChoice.plays = 2
      progress.budget.cleared = [11, 12, 13, 14, 15, 16]
      progress.budget.currentLevel = 16
    })
    expect(recommendNextAction(account).game).toBe('quickTimeChoice')
  })

  it('uses the stable General Knowledge tie-break', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 2
      progress.stats.quickTimeChoice.plays = 2
      progress.budget.cleared = [11, 12, 13, 14, 15, 16]
    })
    expect(recommendNextAction(account).game).toBe('generalKnowledge')
  })

  it('offers a budget replay if budget is the least-played destination', () => {
    const account = makeAccount((progress) => {
      progress.stats.generalKnowledge.plays = 7
      progress.stats.quickTimeChoice.plays = 8
      progress.budget.cleared = [11, 12, 13, 14, 15, 16]
    })
    const action = recommendNextAction(account)
    expect(action.game).toBe('budget')
    expect(action.path).toBe('/budget')
    expect(action.progress).toBe(100)
    expect(action.actionLabel).toBe('Open Budget Testing')
  })
})
