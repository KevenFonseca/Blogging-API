jest.spyOn(console, 'log').mockImplementation(() => {});

const request = require('supertest')
const app = require('../app')
const mongoose = require('mongoose')
require('dotenv').config({ path: '.env.test' })

let token
let blogId

describe('Blogs API', () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_DB_URL)

        // Create user for tests
        await request(app)
            .post('/api/auth/signup')
            .send({
                firstName: 'Test',
                lastName: 'Blog',
                email: 'test@example.com',
                password: '123456'
            })

        const signinRes = await request(app)
                .post('/api/auth/signin')
                .send({
                    email: 'test@example.com',
                    password: '123456'
                })

        token = signinRes.body.token
    }, 30000)

    afterAll(async () => {
        await mongoose.connection.dropDatabase()
        await mongoose.connection.close()
    })

    test('Create a new Blog', async () => {
        const res = await request(app)
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Getting Started with Node.js and Express',
                description: 'Understand why Node.js and Express are so widely used in backend development.',
                body: 'Node.js allows you to use JavaScript on the server, making development faster and more unified. With Express, creating routes and APIs becomes simple and organized. This combination is ideal for those who want to get started in the world of backend and build modern applications.',
                tags: ['node', 'express', 'backend']
            })
        
        expect(res.statusCode).toBe(201)
        expect(res.body.state).toBe('draft')
        expect(res.body.title).toBe('Getting Started with Node.js and Express')
    
        blogId = res.body._id
    })

    test('Get all published blogs (none published)', async () => {
        const res = await request(app)
            .get('/api/blogs')

        expect(res.statusCode).toBe(200)
        expect(res.body.total).toBe(0)
    })

    test('Update the blogs to published state', async () => {
        const res = await request(app)
            .patch(`/api/blogs/${blogId}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.statusCode).toBe(200)
        expect(res.body.state).toBe('published')

    })

    test('Get all published blogs (One published)', async () => {
        const res = await request(app)
            .get('/api/blogs')

        expect(res.statusCode).toBe(200)
        expect(res.body.total).toBe(1)
    })

    test('Get a single blog', async () => {
        const res = await request(app)
            .get(`/api/blogs/${blogId}`)

        expect(res.statusCode).toBe(200)
        expect(res.body.read_count).toBe(1)
    })

    test('Get all blogs of the authenticated user', async () => {
        const res = await request(app)
            .get('/api/blogs/myblogs')
            .set('Authorization', `Bearer ${token}`)

            expect(res.statusCode).toBe(200)
            expect(res.body.total).toBeGreaterThan(0)
    })

    test('Update the blog of the authenticated user', async () => {
        const res = await request(app)
            .put(`/api/blogs/${blogId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Getting Started with Backend'
            })

        expect(res.statusCode).toBe(200)
        expect(res.body.title).toBe('Getting Started with Backend')
    })

    test('Delete the blog of the authenticated user', async () => {
        const res = await request(app)
            .delete(`/api/blogs/${blogId}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.statusCode).toBe(200)
        expect(res.body.message).toBe('Blog deleted successfully')
    })
})