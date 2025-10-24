jest.spyOn(console, 'log').mockImplementation(() => {});

const request = require('supertest')
const app = require('../app')
const mongoose = require('mongoose')
const User = require('../models/user.model')
require('dotenv').config({ path: '.env.test' })

describe('Auth API', () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_DB_URL)
    })

    afterAll(async () => {
        await mongoose.connection.dropDatabase()
        await mongoose.connection.close()
    })

    test('You must register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/signup')
            .send({
                firstName: 'Test',
                lastName: 'User',
                email: 'test@example.com',
                password: '123456'
            })

        expect(res.statusCode).toBe(201)
        expect(res.body).toHaveProperty('token')
        expect(res.body.user.email).toBe('test@example.com')
    })

    test('You must log in as an existing user', async () => {
        const res = await request(app)
            .post('/api/auth/signin')
            .send({
                email: 'test@example.com',
                password: '123456'
            })

        expect(res.statusCode).toBe(200)
        expect(res.body).toHaveProperty('token')
    })
})