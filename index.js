'use strict'

const { createServer } = require('./lib/server')

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000)
  createServer().listen(port, () => {
    console.log(`taskboard listening on ${port}`)
  })
}

module.exports = { createServer }
