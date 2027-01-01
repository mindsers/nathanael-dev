import assert from 'node:assert/strict'
import test from 'node:test'

import en from '../messages/en.ts'
import fr from '../messages/fr.ts'

function keys(messages: object, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'object' ? keys(value, `${prefix}${key}.`) : [prefix + key]
  )
}

test('English and French have the same message keys', () => {
  assert.deepEqual(keys(fr).sort(), keys(en).sort())
})
