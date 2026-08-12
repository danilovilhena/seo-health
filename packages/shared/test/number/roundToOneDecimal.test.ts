import { describe, expect, it } from 'vitest'
import { roundToOneDecimal } from '../../src/number/roundToOneDecimal.js'

describe('roundToOneDecimal', () => {
  it('rounds to one decimal place', () => {
    expect(roundToOneDecimal(66.6666)).toBe(66.7)
    expect(roundToOneDecimal(87.54)).toBe(87.5)
  })

  it('keeps integers and exact tenths unchanged', () => {
    expect(roundToOneDecimal(100)).toBe(100)
    expect(roundToOneDecimal(0.1)).toBe(0.1)
  })

  it('rounds halves up', () => {
    expect(roundToOneDecimal(2.25)).toBe(2.3)
  })
})
