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

function parseLimit (value) {
  if (value === null || value === undefined) return 20
  const n = Number(value)
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new AppError('INVALID_LIMIT')
  return n
}

function validateDue (due) {
  if (due === undefined || due === null) return null
  if (typeof due !== 'string' || Number.isNaN(Date.parse(due))) throw new AppError('INVALID_DUE_DATE')
  const date = new Date(due)
  if (date.getUTCFullYear() > 2100) throw new AppError('INVALID_DUE_DATE')
  return date.toISOString()
}

module.exports = { validateTitle, validateTags, parseLimit, validateDue }
