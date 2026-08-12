import { roundToOneDecimal } from '@seo-health/shared'
import type { CategoryScoreInput } from '../types.js'
import { assertPositiveWeight } from './assertPositiveWeight.js'

/**
 * Combine category scores into the overall health score, 0 to 100.
 * Categories that did not run (score null) do not count.
 * Returns null when no category ran.
 */
export const computeHealthScore = (categories: readonly CategoryScoreInput[]): number | null => {
  let earned = 0
  let possible = 0
  for (const category of categories) {
    assertPositiveWeight(category.weight, 'category')
    if (category.score === null) continue
    earned += category.score * category.weight
    possible += category.weight
  }
  if (possible === 0) return null
  return roundToOneDecimal(earned / possible)
}
