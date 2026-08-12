import { expect, it } from 'vitest'
import { cn } from '../../src/lib/utils.js'

it('joins class names and drops falsy values', () => {
  expect(cn('a', false, undefined, 'b')).toBe('a b')
})

it('lets the later Tailwind class win a conflict', () => {
  expect(cn('p-2', 'p-4')).toBe('p-4')
})
