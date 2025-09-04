//import helpers
const checkUserExists = require('./checkUserExists')

const validateUserInputData = async function (req, res, fullValidation = false, user, changePassword = false) {

    const userData = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password,
        passwordconfirmation: req.body.passwordconfirmation,
    }

    if (fullValidation) {
        // validations
        if (!userData.name) {
            res.status(422).json({ message: 'Nome vazio ou inválido, tente novamente!' })
            return
        }
        if (!userData.email) {
            res.status(422).json({ message: 'E-mail vazio ou inválido, tente novamente!' })
            return
        }
        if (user) {

            //check if email has already taken
            if (user.email !== userData.email) {
                if (await checkUserExists(userData.email, res)) {
                    res.status(422).json({ message: 'E-mail, já está cadastrado!' })
                    return
                }
            }
        }
        if (!userData.phone) {
            res.status(422).json({ message: 'Telefone vazio ou inválido, tente novamente!' })
            return
        }
        if (changePassword ? false : !userData.password) {
            res.status(422).json({ message: 'Senha vazio ou inválido, tente novamente!' })
            return
        }
        if (changePassword ? false : !userData.passwordconfirmation) {
            res.status(422).json({ message: 'confirmação de senha, vazio ou inválido, tente novamente!' })
            return
        }
        if (changePassword ? false : userData.password !== userData.passwordconfirmation) {
            res.status(422).json({ message: 'As senhas não são iguais, tente novamente!' })
            return
        }

    } else {
        if (!userData.email) {
            res.status(422).json({ message: 'E-mail vazio ou inválido, tente novamente!' })
            return
        }
        if (!userData.password) {
            res.status(422).json({ message: 'Senha vazio ou inválido, tente novamente!' })
            return
        }
    }

}

module.exports = validateUserInputData