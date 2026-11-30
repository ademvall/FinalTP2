import express from 'express';
import ControladorZonas from '../controlador/zonas.js'

class RouterZonas {
    constructor() {
        this.controladorZonas = new ControladorZonas()
    }

    config() {
        const router = express.Router()

        router.get('/zonas', this.controladorZonas.obtenerZonas)
        return router
    }
}

export default RouterZonas
