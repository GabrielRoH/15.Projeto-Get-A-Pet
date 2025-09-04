const User = require("../models/User")

const checkUserExists = async function (validation, res, thereIsNo = false) {
    //check if user exists
    const userExists = await User.findOne({ email: validation })

    if (thereIsNo) {
        if (!userExists) {
            res.status(422).json({ message: 'E-mail não há cadastrado, nesse e-mail!' })
            return
        }
    } else {
        if (userExists) {
            res.status(422).json({ message: 'E-mail já cadastrado, escolha outro, por favor!' })
            return
        }
    }

    if (userExists === null) {
        return false
    }

    return userExists

}

module.exports = checkUserExists