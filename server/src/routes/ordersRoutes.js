import express from 'express'
import { createOrder, listOrders, updateOrder } from '../controllers/ordersController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const ordersRouter = express.Router()

ordersRouter.get('/', requireAuth(), asyncHandler(listOrders))
ordersRouter.post('/', requireAuth(), asyncHandler(createOrder))
ordersRouter.patch('/:id', requireAuth(), asyncHandler(updateOrder))
