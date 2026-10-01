'use strict'

const { AppError } = require('./errors')

function validateTitle (title) {
  if (typeof title !== 'string') throw new AppError('INVALID_TITLE')
  if (title.length === 0 || title.length > 100) throw new AppError('INVALID_TITLE')
  return title
}

module.exports = { validateTitle }
