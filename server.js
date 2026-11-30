import express from 'express'
import RouterDrones from './router/drones.js'
import RouterZonas from './router/zonas.js'


class Server {
    #port = null
    #routerDrones = null
    #routerZonas = null


    constructor(port) {
        this.#port = port
        this.#routerDrones = new RouterDrones()
        this.#routerZonas = new RouterZonas()
    }

    start() {
        const app = express()
        app.use(express.json())

        app.use('/', this.#routerDrones.config())
        app.use('/', this.#routerZonas.config())

        const server = app.listen(this.#port, () => console.log(`Servidor ApiRestful escuchando en http://localhost:${this.#port}`))
        server.on('error', error => console.log('Servidor en error:', error))
    }
}

export default Server
