const mongoose = require('mongoose')

async function main() {
    //await mongoose.connect('mongodb://loadingcode-fs.ddns.net:27017/getapet')
    await mongoose.connect('mongodb://localhost:27017/getapet')
    console.log('Conectado ao mongoose')
}

main().catch((err) => {
    console.log(err)
})

module.exports = mongoose