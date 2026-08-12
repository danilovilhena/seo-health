import { describe, expect, it } from 'vitest'
import { computeHealthScore } from '../../src/score/computeHealthScore.js'

describe('computeHealthScore', () => {
  it('returns the weighted mean of category scores', () => {
    const score = computeHealthScore([
      { score: 100, weight: 3 },
      { score: 50, weight: 1 },
    ])
    expect(score).toBe(87.5)
  })

  it('skips categories that did not run', () => {
    const score = computeHealthScore([
      { score: 80, weight: 1 },
      { score: null, weight: 5 },
    ])
    expect(score).toBe(80)
  })

  it('returns null when no category ran', () => {
    expect(computeHealthScore([])).toBeNull()
    expect(computeHealthScore([{ score: null, weight: 1 }])).toBeNull()
  })

  it('rejects a non-positive weight even on a null-score category', () => {
    expect(() => computeHealthScore([{ score: null, weight: 0 }])).toThrow(RangeError)
  })

  it('rounds to one decimal', () => {
    const score = computeHealthScore([
      { score: 100, weight: 1 },
      { score: 100, weight: 1 },
      { score: 0, weight: 1 },
    ])
    expect(score).toBe(66.7)
  })
})
