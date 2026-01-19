import express from 'express'
import { login, register } from '../controllers/authController.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const authRouter = express.Router()

authRouter.post('/register', asyncHandler(register))
authRouter.post('/login', asyncHandler(login))
