//Pegar as informações do usuário pelo token
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Helpers
const getToken = require('./getToken')

const getUserByToken = async (token) => {
    // verificando se o usuário possui um token
    if (!token) {
        return res.status(401).json({ message: "Acesso Negado!" })
    }

    const decoded = jwt.verify(token, 'encryptedToken')

    const userId = decoded.id

    const user = await User.findOne({ _id: userId })

    // check user not found
    if (!user) {
        res.status(422).json({ message: 'Usuário não encontrado!' })
        return
    }

    return user
}

module.exports = getUserByToken

