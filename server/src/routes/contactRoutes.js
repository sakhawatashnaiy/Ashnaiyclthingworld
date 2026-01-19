import express from 'express'
import { createContactMessage } from '../controllers/contactController.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const contactRouter = express.Router()

// Public endpoint: lets users send a contact message.
contactRouter.post('/', asyncHandler(createContactMessage))
