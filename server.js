const express = require('express')
const connectDB = require('./config/db')
require('dotenv').config()

const PORT = process.env.PORT || 3000

const server = express()

// Connect to Database
connectDB()

server.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})