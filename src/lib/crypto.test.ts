import { describe, expect, it } from 'vitest'
import { createSalt, hashPassword, verifyPassword } from './crypto'

describe('password hashing', () => {
  it('produces a stable hash for the same password and salt', async () => {
    const salt = createSalt()
    const first = await hashPassword('demo123', salt)
    const second = await hashPassword('demo123', salt)
    expect(first).toBe(second)
    expect(first).not.toBe('demo123')
  })

  it('verifies the right password and rejects the wrong one', async () => {
    const salt = createSalt()
    const hash = await hashPassword('demo123', salt)
    await expect(verifyPassword('demo123', salt, hash)).resolves.toBe(true)
    await expect(verifyPassword('wrong-password', salt, hash)).resolves.toBe(false)
  })

  it('uses a different hash for the same password with a different salt', async () => {
    const first = await hashPassword('demo123', createSalt())
    const second = await hashPassword('demo123', createSalt())
    expect(first).not.toBe(second)
  })
})
