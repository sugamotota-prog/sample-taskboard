'use strict'

function sendJson (res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.end(body === undefined ? '' : JSON.stringify(body))
}

module.exports = { sendJson }
