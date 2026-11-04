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

test('GET /tasks/:id returns 404 for unknown ids', async (t) => {
  const request = await start(t)
  const res = await request('GET', '/tasks/9')
  assert.equal(res.status, 404)
  assert.equal(res.body.error, 'TASK_NOT_FOUND')
})

test('GET /tasks/:id returns the task', async (t) => {
  const request = await start(t)
  await request('POST', '/tasks', { title: 'a' })
  assert.equal((await request('GET', '/tasks/1')).body.title, 'a')
})

test('PATCH /tasks/:id marks a task as done and renames it', async (t) => {
  const request = await start(t)
  await request('POST', '/tasks', { title: 'a' })
  const res = await request('PATCH', '/tasks/1', { done: true, title: 'b' })
  assert.equal(res.body.done, true)
  assert.equal(res.body.title, 'b')
  assert.equal((await request('PATCH', '/tasks/1', {})).status, 200)
})

test('DELETE /tasks/:id returns 204', async (t) => {
  const request = await start(t)
  await request('POST', '/tasks', { title: 'a' })
  assert.equal((await request('DELETE', '/tasks/1')).status, 204)
})

test('GET /tasks filters by query', async (t) => {
  const request = await start(t)
  await request('POST', '/tasks', { title: 'a', tags: ['x'] })
  await request('POST', '/tasks', { title: 'b' })
  assert.equal((await request('GET', '/tasks?tag=x')).body.length, 1)
  assert.equal((await request('GET', '/tasks?done=false')).body.length, 2)
  assert.equal((await request('GET', '/tasks?limit=1')).body.length, 1)
  assert.equal((await request('GET', '/tasks?limit=0')).status, 400)
})
