// import Model
const Pet = require('../models/Pet')

// import helpers
const checkPetExistById = require('./checkPetExistById')


async function getPet(req, res) {
    const id = await checkPetExistById(req, res)

    //check pet exist
    const pet = await Pet.findOne({ _id: id })

    if (!pet) {
        res.status(404).json({ message: 'Pet não encontrado!' })
    }

    return pet


}

module.exports = getPet