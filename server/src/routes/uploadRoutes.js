import express from 'express'
import { uploadImage, uploadSingleImage } from '../controllers/uploadController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const uploadRouter = express.Router()

// Helpful response when someone visits this route in the browser (GET).
uploadRouter.get('/', (req, res) => {
	res.status(405).json({
		message: 'Use POST /api/upload with multipart/form-data field "image" and an admin JWT.',
	})
})

uploadRouter.post(
	'/',
	requireAuth(),
	requireRole(['owner', 'admin', 'manager']),
	uploadSingleImage,
	asyncHandler(uploadImage),
)
