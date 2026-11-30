import Server from './server.js'
import config from './config.js'

const server = new Server(config.PORT || 8080)
server.start()
