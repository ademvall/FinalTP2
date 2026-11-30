import ServicioZonas from "../servicio/zonas.js"

class ControladorZonas {
    #servicio = null

    constructor() {
        this.#servicio = new ServicioZonas()
    }


    obtenerZonas = async (req, res) => {
        try {
            const zonas = await this.#servicio.obtenerZonas()
            res.json(zonas)
        }
        catch (error) {
            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }
}

export default ControladorZonas
