import { describe, expect, it } from 'vitest'
import { createAccount, restoreDemoData, validatePassword, validateUsername } from './storage'
import { createDemoAccount } from './storage'

describe('account validation', () => {
  it('accepts valid usernames', () => {
    expect(validateUsername('thabo_99')).toBeNull()
    expect(validateUsername('  demo  ')).toBeNull()
  })

  it('rejects short, long and invalid usernames', () => {
    expect(validateUsername('ab')).toContain('3 characters')
    expect(validateUsername('a'.repeat(21))).toContain('20 characters')
    expect(validateUsername('bad name')).toContain('letters, numbers or underscores')
  })

  it('requires a six-character password', () => {
    expect(validatePassword('12345')).toContain('6 characters')
    expect(validatePassword('123456')).toBeNull()
  })
})

describe('account creation', () => {
  it('creates a fresh account at level 1 with no badges', async () => {
    const account = await createAccount('NewUser', 'secret1')
    expect(account.username).toBe('NewUser')
    expect(account.usernameLower).toBe('newuser')
    expect(account.progress.xp).toBe(0)
    expect(account.progress.badges).toEqual({})
    expect(account.progress.budget.currentLevel).toBe(11)
    expect(account.salt).not.toBe('')
    expect(account.hash).not.toBe('secret1')
  })

  it('creates the populated demo account', async () => {
    const demo = await createDemoAccount()
    expect(demo.username).toBe('demo')
    expect(demo.progress.xp).toBe(300)
    expect(demo.progress.streak.count).toBe(3)
    expect(demo.progress.budget.currentLevel).toBe(13)
    expect(demo.progress.badges['getting-started']).toBeDefined()
    expect(demo.progress.badges['all-rounder']).toBeDefined()
    expect(demo.progress.badges['on-a-roll']).toBeDefined()
  })

  it('restores the demo profile and progress', async () => {
    const demo = await createDemoAccount()
    const damaged = {
      ...demo,
      profile: { available: false, location: 'Nowhere', status: '' },
      progress: { ...demo.progress, xp: 0, badges: {}, streak: { count: 0, lastPlayedDay: null } }
    }
    const restored = restoreDemoData(damaged)
    expect(restored.profile.location).toBe('Cape Town')
    expect(restored.progress.xp).toBe(300)
    expect(restored.progress.streak.count).toBe(3)
  })
})
