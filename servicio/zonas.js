import ModelFactory from '../modelo/DAOs/zonasFactory.js'
import config from '../config.js'

class Servicio {
    #modelo = null

    constructor() {
        this.#modelo = ModelFactory.get(config.MODO_PERSISTENCIA)
    }

    obtenerZonas = async () => {
        const zonas = await this.#modelo.obtenerZonas()
        return zonas
    }
}

export default Servicio
