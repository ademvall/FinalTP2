import express from 'express';
import ControladorDrones from '../controlador/drones.js'

class RouterDrones {
    constructor() {
        this.controladorDrones = new ControladorDrones()
    }

    config() {
        const router = express.Router()

        router.get('/drones', this.controladorDrones.obtenerDrones)
        router.post('/drones', this.controladorDrones.guardarDron)
        return router
    }
}

export default RouterDrones
