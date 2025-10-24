const express = require('express')
const cors = require('cors')
require('dotenv').config()

// Create the app
const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Import routes
const userRoute = require('./routes/user.route')
const blogRoute = require('./routes/blog.route')

// Routes
app.use('/api/auth', userRoute)
app.use('/api/blogs', blogRoute)

module.exports = app