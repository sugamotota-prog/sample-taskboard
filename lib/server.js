'use strict'

const http = require('node:http')
const { createStore } = require('./tasks')
const { createRouter } = require('./router')

function createServer () {
  return http.createServer(createRouter(createStore()))
}

module.exports = { createServer }
