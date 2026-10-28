'use strict'

const { AppError } = require('./errors')

function createStore () {
  const tasks = new Map()
  let nextId = 1

  return {
    create ({ title, tags = [] }) {
      const task = { id: nextId++, title, done: false, tags, createdAt: new Date().toISOString() }
      tasks.set(task.id, task)
      return task
    },
    list () {
      return [...tasks.values()]
    },
    get (id) {
      const task = tasks.get(id)
      if (!task) throw new AppError('TASK_NOT_FOUND')
      return task
    },
    update (id, changes) {
      return Object.assign(this.get(id), changes)
    },
    remove (id) {
      this.get(id)
      tasks.delete(id)
    }
  }
}

module.exports = { createStore }
