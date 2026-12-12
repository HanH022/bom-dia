import { describe, expect, it } from 'vitest'
import { addDays } from './date'

describe('addDays', () => {
  it('adds days within a month', () => {
    expect(addDays('2026-05-10', 3)).toBe('2026-05-13')
  })

  it('rolls over to the next month', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01')
  })

  it('rolls over to the next year', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })

  it('handles leap years', () => {
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
  })

  it('is not thrown off by daylight saving (Europe changes clocks on 29 March 2026)', () => {
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30')
  })

  it('adding 0 days returns the same date', () => {
    expect(addDays('2026-05-10', 0)).toBe('2026-05-10')
  })
})
