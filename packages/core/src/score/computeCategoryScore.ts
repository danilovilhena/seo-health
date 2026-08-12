import { roundToOneDecimal } from '@seo-health/shared'
import type { CheckResult } from '../types.js'
import { assertPositiveWeight } from './assertPositiveWeight.js'
import { SEVERITY_FACTOR } from './severityFactor.js'

/**
 * Score one category from its check results, 0 to 100.
 * `not-run` checks do not count. Returns null when no check ran.
 */
export const computeCategoryScore = (results: readonly CheckResult[]): number | null => {
  let earned = 0
  let possible = 0
  for (const result of results) {
    assertPositiveWeight(result.weight, `check ${result.checkId}`)
    if (result.status === 'not-run') continue
    const effective = result.weight * SEVERITY_FACTOR[result.severity]
    possible += effective
    if (result.status === 'pass') earned += effective
  }
  if (possible === 0) return null
  return roundToOneDecimal((earned / possible) * 100)
}
