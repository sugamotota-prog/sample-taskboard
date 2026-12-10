'use strict'

const { AppError } = require('./errors')
const { validateTitle, validateTags, parseLimit, validateDue } = require('./validate')
const { sendJson } = require('./respond')

async function readJson (req) {
  let raw = ''
  for await (const chunk of req) raw += chunk
  if (raw === '') return {}
  try {
    return JSON.parse(raw)
  } catch {
    throw new AppError('INVALID_JSON')
  }
}

function createRouter (store) {
  return async function handle (req, res) {
    const url = new URL(req.url, 'http://localhost')
    const match = url.pathname.match(/^\/tasks\/(\d+)$/)
    try {
      if (url.pathname === '/tasks' && req.method === 'GET') {
        const query = url.searchParams
        const done = query.has('done') ? query.get('done') === 'true' : undefined
        const tag = query.get('tag') ?? undefined
        return sendJson(res, 200, store.list({ done, tag, limit: parseLimit(query.get('limit')) }))
      }
      if (url.pathname === '/tasks' && req.method === 'POST') {
        const body = await readJson(req)
        return sendJson(res, 201, store.create({ title: validateTitle(body.title), tags: validateTags(body.tags), due: validateDue(body.due) }))
      }
      if (match && req.method === 'GET') return sendJson(res, 200, store.get(Number(match[1])))
      if (match && req.method === 'PATCH') {
        const body = await readJson(req)
        const changes = {}
        if (body.title !== undefined) changes.title = validateTitle(body.title)
        if (body.done !== undefined) changes.done = Boolean(body.done)
        return sendJson(res, 200, store.update(Number(match[1]), changes))
      }
      if (match && req.method === 'DELETE') {
        store.remove(Number(match[1]))
        return sendJson(res, 204)
      }
      sendJson(res, 404, { error: 'NOT_FOUND' })
    } catch (err) {
      if (err instanceof AppError) return sendJson(res, err.status, { error: err.code, message: err.message })
      sendJson(res, 500, { error: 'INTERNAL' })
    }
  }
}

module.exports = { createRouter }
