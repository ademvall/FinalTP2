import ServicioDrones from "../servicio/drones.js"

class ControladorDrones {
    #servicio = null

    constructor() {
        this.#servicio = new ServicioDrones()
    }


    obtenerDrones = async (req, res) => {
        try {
            const drones = await this.#servicio.obtenerDrones()
            res.json(drones)
        }
        catch (error) {
            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }

    guardarDron = async (req, res) => {
        try {
            const dron = req.body ?? {}

            const respuesta = await this.#servicio.guardarDron(dron)
            res.json(respuesta)
        }
        catch (error) {
            // Error de validación (Joi): no se modificó ningún dato
            if (error.isJoi) return res.status(400).json({ guardado: false })

            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }
}

export default ControladorDrones
