const app = require('./app')
const PORT = process.env.PORT || 3000

app.use('/', (req, res) => {
    res.send('Welcome to Blogging API')
})

app.listen(PORT, () => {
    console.log(`Sever is running on port ${PORT}`)
})