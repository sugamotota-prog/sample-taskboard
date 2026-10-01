'use strict'

function createStore () {
  const tasks = new Map()
  let nextId = 1

  return {
    create ({ title }) {
      const task = { id: nextId++, title, done: false, createdAt: new Date().toISOString() }
      tasks.set(task.id, task)
      return task
    },
    list () {
      return [...tasks.values()]
    }
  }
}

module.exports = { createStore }
