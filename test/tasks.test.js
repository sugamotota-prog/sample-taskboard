'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createStore } = require('../lib/tasks')

test('create assigns increasing ids', () => {
  const store = createStore()
  assert.equal(store.create({ title: 'a' }).id, 1)
  assert.equal(store.create({ title: 'b' }).id, 2)
})

test('list returns created tasks', () => {
  const store = createStore()
  store.create({ title: 'a' })
  assert.equal(store.list().length, 1)
})

test('get throws TASK_NOT_FOUND for unknown ids', () => {
  const store = createStore()
  assert.throws(() => store.get(42), { code: 'TASK_NOT_FOUND' })
})

test('update merges changes', () => {
  const store = createStore()
  const task = store.create({ title: 'a' })
  assert.equal(store.update(task.id, { done: true }).done, true)
})

test('remove deletes the task', () => {
  const store = createStore()
  const task = store.create({ title: 'a' })
  store.remove(task.id)
  assert.equal(store.list().length, 0)
})

test('list filters by done and tag and applies limit', () => {
  const store = createStore()
  store.create({ title: 'a', tags: ['x'] })
  const b = store.create({ title: 'b', tags: ['y'] })
  store.update(b.id, { done: true })
  store.create({ title: 'c', tags: ['x'] })
  assert.equal(store.list({ done: true }).length, 1)
  assert.equal(store.list({ tag: 'x' }).length, 2)
  assert.equal(store.list({ limit: 1 }).length, 1)
})
