const mongoose = require('mongoose')
require('dotenv').config({
    path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env'
})

const MONGO_DB_URL = process.env.MONGO_DB_URL

const connectDB = async () => {
    try {
        if (!MONGO_DB_URL) {
            throw new Error('MongoDB URL not found in enviroment variables')
        }
        await mongoose.connect(MONGO_DB_URL)

        if (process.env.NODE_ENV !== 'test') {
            console.log('MongoDB connected')
        }       
    } catch (err) {
        console.log('An erro occured', err.message)
    }
}

module.exports = connectDB