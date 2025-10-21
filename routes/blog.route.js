const blogRouter = require('express').Router()
const blogController = require('../controllers/blog.controller')
const authenticate = require('../middleware/auth.middleware')

// Private
blogRouter.post('/', authenticate, blogController.createBlog)

// Public
blogRouter.get('/', blogController.getAllPublishedBlogs)
blogRouter.get('/:id', blogController.getSingleBlog)

module.exports = blogRouter