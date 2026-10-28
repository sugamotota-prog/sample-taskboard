'use strict'

const { AppError } = require('./errors')

function validateTitle (title) {
  if (typeof title !== 'string') throw new AppError('INVALID_TITLE')
  const trimmed = title.trim()
  if (trimmed.length === 0 || trimmed.length > 100) throw new AppError('INVALID_TITLE')
  return trimmed
}

function validateTags (tags) {
  if (tags === undefined) return []
  const ok = Array.isArray(tags) && tags.length <= 5 &&
    tags.every((t) => typeof t === 'string' && t.length > 0)
  if (!ok) throw new AppError('INVALID_TAGS')
  return [...new Set(tags)]
}

module.exports = { validateTitle, validateTags }
