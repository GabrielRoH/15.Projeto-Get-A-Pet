const jwt = require('jsonwebtoken')


const createUserToken = async (user, req, res) => {

    // create token
    const token = jwt.sign({
        name: user.name,
        id: user._id
    }, "encryptedToken")

    //return token
    res.status(200).json({
        message: `Bem vindo, ${user.name}`,
        token: token,
        userId: user._id
    })


}

module.exports = createUserToken