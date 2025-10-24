const app = require('./app')
const connectDB = require('./config/db')

const PORT = process.env.PORT || 3000

// Connect to the Database
connectDB()

app.use('/', (req, res) => {
    res.send('Welcome to Blogging API')
})

app.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})