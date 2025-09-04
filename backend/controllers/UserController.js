//Import models
const User = require('../models/User')

// External modules
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

//import helpers
const checkUserExists = require('../helpers/checkUserExists')
const createUserToken = require('../helpers/createUserToken')
const validateUserInputData = require('../helpers/validateUserInputData')
const getToken = require('../helpers/getToken')
const getUser = require('../helpers/getUser')
const encryptedPassword = require('../helpers/encryptedPassword')

module.exports = class UserController {
    static async register(req, res) {

        const { name, email, phone, password, passwordconfirmation } = req.body


        await validateUserInputData(req, res, true)

        await checkUserExists(email, res)

        // cerate user
        const user = new User({
            name,
            email,
            phone,
            password: await encryptedPassword(password)
        })

        try {
            const newUser = await user.save()
            await createUserToken(newUser, req, res)
            return
        } catch (err) {
            res.status(500).json({ message: err })
        }

        res.end()
    }

    static async login(req, res) {

        const { name, email, phone, password, passwordconfirmation } = req.body

        await validateUserInputData(req, res)
        const user = await checkUserExists(email, res, true)

        //check if password match with db password
        const checkPassword = await bcrypt.compare(password, user.password)

        if (!checkPassword) {
            res.status(402).json({ message: "Senha inválida" })
        }

        await createUserToken(user, req, res)

    }

    static async checkUser(req, res) {
        let currentUser

        if (req.headers.authorization) {
            const token = getToken(req)
            const decoded = jwt.verify(token, 'encryptedToken')
            currentUser = await User.findById(decoded.id)
            currentUser.password = undefined
        } else {
            currentUser = null
        }

        res.status(200).send(currentUser)
    }

    static async getUserById(req, res) {
        const id = req.params.id

        const user = await User.findById(id).select('-password')

        if (!user) {
            res.status(422).json({ message: 'Usuário não encontrado!' })
            return
        }

        res.status(200).json({ user })
    }

    static async editUser(req, res) {

        const { name, email, phone, password, passwordconfirmation } = req.body

        const user = await getUser(req)

        let image = ''

        if (req.file) {
            user.image = req.file.filename
        }

        if (user.password === password) {
            await validateUserInputData(req, res, true, user, false) // without return
        } else {
            await validateUserInputData(req, res, true, user, true) // without return
        }

        // necessary checks
        await checkUserExists(user.email, res, true) // with return

        // sending edition
        user.name = name
        user.email = email
        user.phone = phone


        if (user.password !== password && password !== "") {
            user.password = await encryptedPassword(password)
            user.passwordconfirmation = passwordconfirmation
        }

        try {
            await User.findOneAndUpdate(
                { _id: user.id },
                { $set: user },
                { new: true }
            )
            res.status(200).json({
                message: 'Usuário atualizado com sucesso!'
            })
            console.log('Usuário atualizado')

        } catch (err) {
            res.status(500).json({ message: err })
        }
    }
}