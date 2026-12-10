'use strict'

// Every error code the API can return. Add new codes here and update
// test/errors.test.js (see CONTRIBUTING.md).
const codes = {
  INVALID_JSON: { status: 400, message: 'request body must be valid JSON' },
  INVALID_TITLE: { status: 400, message: 'title must be 1-100 characters' },
  TASK_NOT_FOUND: { status: 404, message: 'task not found' },
  INVALID_TAGS: { status: 400, message: 'tags must be an array of up to 5 non-empty strings' },
  INVALID_LIMIT: { status: 400, message: 'limit must be an integer between 1 and 100' },
  INVALID_DUE_DATE: { status: 400, message: 'due must be an ISO 8601 date' }
}

class AppError extends Error {
  constructor (code) {
    super(codes[code].message)
    this.code = code
    this.status = codes[code].status
  }
}

module.exports = { codes, AppError }
