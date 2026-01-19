import multer from 'multer'
import { cloudinary, configureCloudinary } from '../config/cloudinary.js'

const upload = multer({ storage: multer.memoryStorage() })

export const uploadSingleImage = upload.single('image')

export async function uploadImage(req, res) {
	// Ensure Cloudinary SDK is configured with the current env values.
	// This prevents signature errors when env vars were changed without a full server restart.
	const configured = configureCloudinary()
	if (!configured) {
		return res.status(500).json({ message: 'Cloudinary is not configured on the server' })
	}
	if (!req.file) return res.status(400).json({ message: 'No file uploaded (field name: image)' })

	const folder = String(process.env.CLOUDINARY_FOLDER || 'acw').trim() || 'acw'

	let result
	try {
		result = await new Promise((resolve, reject) => {
			const stream = cloudinary.uploader.upload_stream(
				{ folder, resource_type: 'image' },
				(err, data) => {
					if (err) reject(err)
					else resolve(data)
				},
			)
			stream.end(req.file.buffer)
		})
	} catch (err) {
		const e = new Error(`Cloudinary upload failed${err?.message ? `: ${err.message}` : ''}`)
		e.statusCode = 502
		throw e
	}

	res.status(201).json({
		url: result.secure_url,
		publicId: result.public_id,
	})
}
