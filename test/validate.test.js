'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const v = require('../lib/validate')

test('validateTitle rejects empty and long titles', () => {
  assert.throws(() => v.validateTitle(''), { code: 'INVALID_TITLE' })
  assert.throws(() => v.validateTitle('x'.repeat(101)), { code: 'INVALID_TITLE' })
  assert.throws(() => v.validateTitle(1), { code: 'INVALID_TITLE' })
})

test('validateTitle trims whitespace', () => {
  assert.equal(v.validateTitle('  hello  '), 'hello')
  assert.throws(() => v.validateTitle('   '), { code: 'INVALID_TITLE' })
})
