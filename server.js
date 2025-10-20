const express = require('express')
require('dotenv').config()

const PORT = process.env.PORT || 3000

const server = express()

server.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})