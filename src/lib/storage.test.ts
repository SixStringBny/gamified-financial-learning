import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  createAccount,
  createDemoAccount,
  DEFAULT_PREFS,
  loadPrefs,
  restoreDemoData,
  savePrefs,
  validatePassword,
  validateUsername
} from './storage'

const PREFS_KEY = 'coinquest:v1:prefs'

function installStorage(initial: Record<string, string> = {}) {
  const store = new Map(Object.entries(initial))
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key)
  })
  return store
}

afterEach(() => {
  vi.unstubAllGlobals()
})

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

describe('preferences', () => {
  it('merges defaults into legacy prefs', () => {
    installStorage({ [PREFS_KEY]: JSON.stringify({ sound: false }) })
    expect(loadPrefs()).toEqual({ sound: false, theme: 'system', reduceMotion: false })
  })

  it('defaults to System, sound on and motion enabled when nothing is stored', () => {
    installStorage()
    expect(loadPrefs()).toEqual(DEFAULT_PREFS)
  })

  it('merges each optional preference independently', () => {
    installStorage({ [PREFS_KEY]: JSON.stringify({ theme: 'light' }) })
    expect(loadPrefs()).toEqual({ sound: true, theme: 'light', reduceMotion: false })
    installStorage({ [PREFS_KEY]: JSON.stringify({ reduceMotion: true }) })
    expect(loadPrefs()).toEqual({ sound: true, theme: 'system', reduceMotion: true })
  })

  it('discards invalid theme and motion values', () => {
    installStorage({
      [PREFS_KEY]: JSON.stringify({ sound: 'yes', theme: 'midnight', reduceMotion: 'no' })
    })
    expect(loadPrefs()).toEqual(DEFAULT_PREFS)
  })

  it('round-trips the extended prefs object', () => {
    const store = installStorage()
    savePrefs({ sound: true, theme: 'dark', reduceMotion: true })
    expect(JSON.parse(store.get(PREFS_KEY) ?? '{}')).toEqual({
      sound: true,
      theme: 'dark',
      reduceMotion: true
    })
    expect(loadPrefs()).toEqual({ sound: true, theme: 'dark', reduceMotion: true })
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
