import express from 'express'
import { listUsers, updateUserRole } from '../controllers/usersController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const usersRouter = express.Router()

usersRouter.get('/', requireAuth(), requireRole(['owner', 'admin', 'manager']), asyncHandler(listUsers))
usersRouter.patch('/:id/role', requireAuth(), requireRole(['owner', 'admin']), asyncHandler(updateUserRole))
