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

test('validateTags dedupes and limits tags', () => {
  assert.deepEqual(v.validateTags(undefined), [])
  assert.deepEqual(v.validateTags(['a', 'a', 'b']), ['a', 'b'])
  assert.throws(() => v.validateTags(['1', '2', '3', '4', '5', '6']), { code: 'INVALID_TAGS' })
  assert.throws(() => v.validateTags('a'), { code: 'INVALID_TAGS' })
})

test('parseLimit defaults to 20 and checks the range', () => {
  assert.equal(v.parseLimit(null), 20)
  assert.equal(v.parseLimit('5'), 5)
  assert.throws(() => v.parseLimit('0'), { code: 'INVALID_LIMIT' })
  assert.throws(() => v.parseLimit('1.5'), { code: 'INVALID_LIMIT' })
})
