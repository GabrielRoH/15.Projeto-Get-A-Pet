//Verificar se o usuário tem um token valido para acessar rotas protegidas
const jwt = require('jsonwebtoken')

// Helpers
const getToken = require('./getToken')

//middleware to validate token
const checkToken = (req, res, next) => {

    //verifica se há headers na requisição
    if (!req.headers.authorization) {
        return res.status(401).json({ message: "Acesso Negado!" })
    }

    const token = getToken(req)

    // verificando se o usuário possui um token
    if (!token) {
        return res.status(401).json({ message: "Acesso Negado!" })
    }

    //verificar o token
    try {
        const verified = jwt.verify(token, 'encryptedToken')
        req.user = verified
        next()
    } catch (err) {
        return res.status(400).json({ message: "Token inválido!" })
    }
}


module.exports = checkToken