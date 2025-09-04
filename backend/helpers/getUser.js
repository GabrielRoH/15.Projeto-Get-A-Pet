// import helper
const getToken = require('./getToken')
const getUserByToken = require('./getUserByToken')

async function getUser(req) {
    const token = getToken(req)
    const user = await getUserByToken(token)

    return user
}

module.exports = getUser