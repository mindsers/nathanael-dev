import assert from 'node:assert/strict'
import test from 'node:test'

import { currentMonth, formatMonth, getDuration } from '../src/lib/duration.ts'

test('counts whole years without a "12 months" remainder', () => {
  assert.deepEqual(getDuration('2023-02', '2027-01'), { years: 4, months: 0 })
  assert.deepEqual(getDuration('2017-02', '2018-01'), { years: 1, months: 0 })
})

test('counts both the first and the last month', () => {
  assert.deepEqual(getDuration('2023-02', '2023-02'), { years: 0, months: 1 })
  assert.deepEqual(getDuration('2015-11', '2018-08'), { years: 2, months: 10 })
})

test('formats months in UTC', () => {
  assert.equal(currentMonth(new Date('2027-01-01T00:00:00Z')), '2027-01')
  assert.equal(formatMonth('2023-02', 'en'), 'Feb 2023')
})
