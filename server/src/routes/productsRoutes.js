import express from 'express'
import {
	createProduct,
	deleteProduct,
	getProduct,
	listProducts,
	updateProduct,
} from '../controllers/productsController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const productsRouter = express.Router()

productsRouter.get('/', asyncHandler(listProducts))
productsRouter.get('/:id', asyncHandler(getProduct))
productsRouter.post('/', requireAuth(), requireRole(['owner', 'admin', 'manager']), asyncHandler(createProduct))
productsRouter.put('/:id', requireAuth(), requireRole(['owner', 'admin', 'manager']), asyncHandler(updateProduct))
productsRouter.delete('/:id', requireAuth(), requireRole(['owner', 'admin', 'manager']), asyncHandler(deleteProduct))
