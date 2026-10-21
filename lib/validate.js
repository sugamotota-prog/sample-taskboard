'use strict'

const { AppError } = require('./errors')

function validateTitle (title) {
  if (typeof title !== 'string') throw new AppError('INVALID_TITLE')
  const trimmed = title.trim()
  if (trimmed.length === 0 || trimmed.length > 100) throw new AppError('INVALID_TITLE')
  return trimmed
}

module.exports = { validateTitle }
