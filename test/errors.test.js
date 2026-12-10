'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const { codes } = require('../lib/errors')

// Bump this number when you add an error code, and document the code in docs/api.md.
const expectedErrors = 6

test('the number of error codes is pinned', () => {
  assert.equal(Object.keys(codes).length, expectedErrors)
})

test('every error code has a status and a message', () => {
  for (const [code, def] of Object.entries(codes)) {
    assert.ok(Number.isInteger(def.status), code)
    assert.ok(def.message.length > 0, code)
  }
})
