//import helpers
const checkUserExists = require('./checkUserExists')

const validatePetsInputData = async function (req, res) {

    const petsData = {
        name: req.body.name,
        age: req.body.age,
        weight: req.body.weight,
        color: req.body.color,
        images: req.files
    }

    console

    // validations
    if (!petsData.name) {
        res.status(422).json({ message: 'Nome vazio ou inválido, tente novamente!' })
        return
    }
    if (!petsData.age) {
        res.status(422).json({ message: 'Idade vazio ou inválido, tente novamente!' })
        return
    }
    if (!petsData.weight) {
        res.status(422).json({ message: 'Tamanho vazio ou inválido, tente novamente!' })
        return
    }
    if (!petsData.color) {
        res.status(422).json({ message: 'Cor vazio ou inválido, tente novamente!' })
        return
    }
    if (!petsData.images && petsData.images.length == 0) {
        res.status(422).json({ message: 'A ou As imagens vazio ou inválido, tente novamente!' })
        return
    }
}

module.exports = validatePetsInputData