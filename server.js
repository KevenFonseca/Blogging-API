const express = require('express')
const connectDB = require('./config/db')
const userRoute = require('./routes/user.route')
const blogRoute = require('./routes/blog.route')
require('dotenv').config()

const server = express()
const PORT = process.env.PORT || 3000

// Connect to the Database
connectDB()

server.use(express.json())

// Routes
server.use('/api/auth', userRoute)
server.use('/api/blog', blogRoute)

server.use('/', (req, res) => {
    res.send('Welcome to Blogging API')
})

server.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})