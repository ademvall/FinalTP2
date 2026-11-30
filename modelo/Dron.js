import joi from 'joi'

class Dron {
    id = null
    latitud = null
    longitud = null
    altura = null
    fechaActualizacion = null

    constructor({ id, latitud, longitud, altura, fechaActualizacion }) {
        this.id = id
        this.latitud = latitud
        this.longitud = longitud
        this.altura = altura
        this.fechaActualizacion = fechaActualizacion
    }

    validar() {
        const schemaDron = joi.object({
            id: joi.string().alphanum().length(6).required(),
            latitud: joi.number().min(-90).max(90).required(),
            longitud: joi.number().min(-180).max(180).required(),
            altura: joi.number().min(0).required(),
        })


        // convert:false -> un número enviado como string ("45") no es válido
        const { error } = schemaDron.validate({
            id: this.id,
            latitud: this.latitud,
            longitud: this.longitud,
            altura: this.altura,
        }, { convert: false });

        if (error) throw error
    }


    get() {
        return {
            id: this.id,
            latitud: this.latitud,
            longitud: this.longitud,
            altura: this.altura,
            fechaActualizacion: this.fechaActualizacion
        }
    }
}

export default Dron
