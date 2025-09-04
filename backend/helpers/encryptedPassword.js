// External modules
const bcrypt = require('bcrypt')

const encryptedPassword = async password => {
    // create encrypted passwords
    const salt = await bcrypt.genSalt(12)
    const passwordHash = await bcrypt.hash(password, salt)
    return passwordHash

}

module.exports = encryptedPassword