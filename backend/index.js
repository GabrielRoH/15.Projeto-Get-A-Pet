// import external modules 
const express = require('express')
const cors = require('cors')

//  instantiating express
const app = express()

//request body to json.
app.use(
    express.urlencoded({
        extended: true
    })
)

app.use(express.json())

// Solve cors
app.use(cors({ credentials: true, origin: 'http://localhost:3000' }))

// Public folder for images
app.use(express.static('public'))

// Routes or endpoints
const UserRoutes = require('./routes/UserRoutes')
const PetRoutes = require('./routes/PetRoutes')
app.use('/users', UserRoutes)
app.use('/pets', PetRoutes)

app.listen(5000)