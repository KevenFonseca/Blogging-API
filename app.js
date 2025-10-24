const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
require('dotenv').config()

// Connect to the Database
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

// Import routes
const userRoute = require('./routes/user.route')
const blogRoute = require('./routes/blog.route')

// Routes
server.use('/api/auth', userRoute)
server.use('/api/blogs', blogRoute)

module.exports = app