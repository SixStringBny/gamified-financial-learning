import { describe, expect, it } from 'vitest'
import { GENERAL_KNOWLEDGE_QUESTIONS, QUICK_TIME_CHOICE_QUESTIONS } from '../data/content'
import { sample, shuffle } from './random'

describe('random helpers', () => {
  it('samples the requested number of unique items', () => {
    const picked = sample(GENERAL_KNOWLEDGE_QUESTIONS, 10)
    expect(picked).toHaveLength(10)
    expect(new Set(picked.map((question) => question.id)).size).toBe(10)
  })

  it('does not mutate the source array', () => {
    const source = [...GENERAL_KNOWLEDGE_QUESTIONS]
    shuffle(source)
    expect(source).toEqual(GENERAL_KNOWLEDGE_QUESTIONS)
  })

  it('caps the sample at the bank size', () => {
    expect(sample(QUICK_TIME_CHOICE_QUESTIONS, 999)).toHaveLength(QUICK_TIME_CHOICE_QUESTIONS.length)
  })
})
