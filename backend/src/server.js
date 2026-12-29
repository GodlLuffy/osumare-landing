import app from './app.js'
import { config } from './config.js'

const server = app.listen(config.port, () => {
  console.log(`Osumare Tasks API listening on http://localhost:${config.port}`)
  if (config.usingEphemeralSecret) {
    console.warn(
      'Notice: JWT_SECRET is not set. Using an ephemeral secret for this run (tokens reset on restart).',
    )
  }
})

function shutdown(signal) {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`)
  server.close(() => {
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
