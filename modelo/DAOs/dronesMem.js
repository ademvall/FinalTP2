class ModeloMem {
    #drones = []

    #getIndex = id => this.#drones.findIndex(d => d.id == id)

    obtenerDrones = async () => this.#drones

    // Si el id ya existe actualiza posición, altura y fecha; si no, lo agrega
    guardarDron = async dron => {
        const index = this.#getIndex(dron.id)

        if (index == -1) this.#drones.push(dron)
        else this.#drones.splice(index, 1, dron)

        return dron
    }
}

export default ModeloMem
