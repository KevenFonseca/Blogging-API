const blogRouter = require('express').Router()
const blogController = require('../controllers/blog.controller')
const authenticate = require('../middleware/auth.middleware')

// Private
blogRouter.post('/', authenticate, blogController.createBlog)
blogRouter.put('/:id', authenticate, blogController.updateOwnerBlogs)
blogRouter.patch('/:id', authenticate, blogController.updateOwnerBlogToPublished)
blogRouter.delete('/:id', authenticate, blogController.deleteOwnerBlogs)

blogRouter.get('/myblogs', authenticate, blogController.getAllOwnerBlogs)

// Public
blogRouter.get('/', blogController.getAllPublishedBlogs)
blogRouter.get('/:id', blogController.getSingleBlog)

module.exports = blogRouter