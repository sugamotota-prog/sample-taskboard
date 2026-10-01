'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const { start } = require('./helper')

test('POST then GET /tasks', async (t) => {
  const request = await start(t)
  const created = await request('POST', '/tasks', { title: 'write docs' })
  assert.equal(created.status, 201)
  const listed = await request('GET', '/tasks')
  assert.equal(listed.body.length, 1)
})

test('invalid JSON returns 400', async (t) => {
  const request = await start(t)
  const res = await request('POST', '/tasks', '{')
  assert.equal(res.status, 400)
  assert.equal(res.body.error, 'INVALID_JSON')
})

test('unknown routes return 404', async (t) => {
  const request = await start(t)
  assert.equal((await request('GET', '/nope')).status, 404)
})

test('empty body is treated as missing title', async (t) => {
  const request = await start(t)
  const res = await request('POST', '/tasks')
  assert.equal(res.body.error, 'INVALID_TITLE')
})

test('unexpected errors return 500 without details', async (t) => {
  const { createRouter } = require('../lib/router')
  const http = require('node:http')
  const server = http.createServer(createRouter({ list () { throw new Error('boom') } }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const res = await fetch(`http://127.0.0.1:${server.address().port}/tasks`)
  assert.equal(res.status, 500)
  assert.deepEqual(await res.json(), { error: 'INTERNAL' })
})
