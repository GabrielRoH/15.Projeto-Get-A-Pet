// import helper from mongoose
const ObjectId = require('mongoose').Types.ObjectId

function checkPetExistById(req, res) {
    const id = req.params.id

    // check if id is valid
    if (!ObjectId.isValid(id)) {
        res.status(422).json({ message: 'ID inválido!' })
        return
    }

    return id

}

module.exports = checkPetExistById

