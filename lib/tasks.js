'use strict'

const { AppError } = require('./errors')

function createStore () {
  const tasks = new Map()
  let nextId = 1

  return {
    create ({ title, tags = [], due = null }) {
      const task = { id: nextId++, title, done: false, tags, due, createdAt: new Date().toISOString() }
      tasks.set(task.id, task)
      return task
    },
    list ({ done, tag, limit = 20 } = {}) {
      let items = [...tasks.values()]
      if (done !== undefined) items = items.filter((t) => t.done === done)
      if (tag !== undefined) items = items.filter((t) => t.tags.includes(tag))
      return items.slice(0, limit)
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
