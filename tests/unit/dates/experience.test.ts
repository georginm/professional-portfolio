import { describe, expect, it } from 'vitest'

import { getYearsOfExperience } from '../../../src/lib/dates/experience'

const start = { year: 2020, month: 8 }

describe('getYearsOfExperience', () => {
  it.each([
    ['2020-07-31', 0],
    ['2020-08-01', 0],
    ['2021-07-31', 0],
    ['2021-08-01', 1],
    ['2026-12-16', 6],
    ['2027-07-31', 6],
    ['2027-08-01', 7],
    ['2030-08-01', 10],
  ] as const)('returns completed years on %s', (date, expected) => {
    expect(getYearsOfExperience(start, new Date(date))).toBe(expected)
  })
})
