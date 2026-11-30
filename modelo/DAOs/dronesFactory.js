import ModeloMem from './dronesMem.js'

class ModeloFactory {
    static #mem = null

    static get(tipo) {
        switch (tipo) {
            default:
                if (!ModeloFactory.#mem) {
                    console.log('-----Usando Modelo de persistencia en Memoria (drones)-----')
                    ModeloFactory.#mem = new ModeloMem()
                }
                return ModeloFactory.#mem
        }
    }

}

export default ModeloFactory
