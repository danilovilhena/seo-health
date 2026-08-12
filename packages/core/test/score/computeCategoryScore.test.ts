import { describe, expect, it } from 'vitest'
import { computeCategoryScore } from '../../src/score/computeCategoryScore.js'
import type { CheckResult } from '../../src/types.js'

const result = (overrides: Partial<CheckResult>): CheckResult => {
  return { checkId: 'title-present', severity: 'error', weight: 1, status: 'pass', ...overrides }
}

describe('computeCategoryScore', () => {
  it('returns 100 when every check passes', () => {
    const results = [
      result({ checkId: 'a' }),
      result({ checkId: 'b', severity: 'warning' }),
      result({ checkId: 'c', severity: 'info' }),
    ]
    expect(computeCategoryScore(results)).toBe(100)
  })

  it('returns 0 when every check fails', () => {
    expect(computeCategoryScore([result({ status: 'fail' })])).toBe(0)
  })

  it('returns null when no check ran', () => {
    expect(computeCategoryScore([])).toBeNull()
    expect(computeCategoryScore([result({ status: 'not-run' })])).toBeNull()
  })

  it('weighs a failed error more than a failed info', () => {
    const failedError = computeCategoryScore([
      result({ checkId: 'a', severity: 'error', status: 'fail' }),
      result({ checkId: 'b', severity: 'info', status: 'pass' }),
    ])
    const failedInfo = computeCategoryScore([
      result({ checkId: 'a', severity: 'error', status: 'pass' }),
      result({ checkId: 'b', severity: 'info', status: 'fail' }),
    ])
    expect(failedError).toBeLessThan(failedInfo as number)
  })

  it('applies severity factors: error 1, warning 0.4, info 0.1', () => {
    const score = computeCategoryScore([
      result({ checkId: 'a', severity: 'error', status: 'pass' }),
      result({ checkId: 'b', severity: 'warning', status: 'fail' }),
      result({ checkId: 'c', severity: 'info', status: 'fail' }),
    ])
    // earned 1 of possible 1.5 -> 66.7
    expect(score).toBe(66.7)
  })

  it('respects the per-check weight', () => {
    const score = computeCategoryScore([
      result({ checkId: 'a', weight: 3, status: 'fail' }),
      result({ checkId: 'b', weight: 1, status: 'pass' }),
    ])
    expect(score).toBe(25)
  })

  it('ignores not-run checks in the denominator', () => {
    const score = computeCategoryScore([
      result({ checkId: 'a', status: 'pass' }),
      result({ checkId: 'b', status: 'not-run' }),
    ])
    expect(score).toBe(100)
  })

  it('rejects a non-positive or non-finite weight', () => {
    expect(() => computeCategoryScore([result({ weight: 0 })])).toThrow(RangeError)
    expect(() => computeCategoryScore([result({ weight: -1 })])).toThrow(RangeError)
    expect(() => computeCategoryScore([result({ weight: Number.NaN })])).toThrow(RangeError)
  })
})
