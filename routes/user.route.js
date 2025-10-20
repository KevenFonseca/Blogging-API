const userRouter = require('express').Router()
const authController = require('../controllers/auth.controller')

userRouter.post('/signup', authController.signup)

userRouter.post('/signin', authController.signin)

module.exports = userRouter