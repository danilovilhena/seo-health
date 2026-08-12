import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button, buttonVariants } from '../../../src/components/ui/button.js'

describe('Button', () => {
  it('renders a real button element with the slot marker', () => {
    render(<Button>Run audit</Button>)
    const button = screen.getByRole('button', { name: 'Run audit' })
    expect(button.getAttribute('data-slot')).toBe('button')
  })

  it('applies the default variant and size classes', () => {
    render(<Button>Default</Button>)
    const button = screen.getByRole('button', { name: 'Default' })
    expect(button.className).toContain('bg-primary')
    expect(button.className).toContain('h-8')
  })

  it('applies a chosen variant and size', () => {
    render(
      <Button variant="destructive" size="sm">
        Delete run
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Delete run' })
    expect(button.className).toContain('text-destructive')
    expect(button.className).toContain('h-7')
  })

  it('merges a custom className, later class wins', () => {
    render(<Button className="h-12">Tall</Button>)
    const button = screen.getByRole('button', { name: 'Tall' })
    expect(button.className).toContain('h-12')
    expect(button.className).not.toContain('h-8')
  })
})

describe('buttonVariants', () => {
  it('builds classes without rendering', () => {
    expect(buttonVariants({ variant: 'link', size: 'icon' })).toContain('size-8')
  })
})
