import DronesFactory from '../modelo/DAOs/dronesFactory.js'
import ZonasFactory from '../modelo/DAOs/zonasFactory.js'
import config from '../config.js'
import Dron from '../modelo/Dron.js'

const DISTANCIA_ALERTA = 120 // metros

function distanciaGPS(lat1, lon1, lat2, lon2) {
    const R = 6371000; // radio terrestre en metros
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;

    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(lat1Rad) * Math.cos(lat2Rad) *
              Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distancia en metros
}

class Servicio {
    #modelo = null
    #modeloZonas = null

    constructor() {
        this.#modelo = DronesFactory.get(config.MODO_PERSISTENCIA)
        this.#modeloZonas = ZonasFactory.get(config.MODO_PERSISTENCIA)
    }

    obtenerDrones = async () => {
        const drones = await this.#modelo.obtenerDrones()
        return drones
    }

    guardarDron = async dron => {
        const dronModelo = new Dron({ ...dron, fechaActualizacion: new Date().toISOString() })

        dronModelo.validar()

        const dronGuardado = await this.#modelo.guardarDron(dronModelo.get())

        const alerta = await this.#calcularAlerta(dronGuardado)
        return { guardado: true, alerta }
    }

    #calcularAlerta = async dron => {
        const zonas = await this.#modeloZonas.obtenerZonas()

        let alerta = null

        for (const zona of zonas) {
            const distancia = distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud)

            if (distancia < DISTANCIA_ALERTA && dron.altura < zona.alturaMaxima) {
                // si hay varias coincidencias se queda con la zona más cercana
                if (!alerta || distancia < alerta.distanciaGPS) {
                    alerta = {
                        idZona: zona.idZona,
                        nombre: zona.nombre,
                        distanciaGPS: distancia,
                        altura: dron.altura
                    }
                }
            }
        }

        return alerta
    }
}

export default Servicio
