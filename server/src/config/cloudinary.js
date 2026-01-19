import { v2 as cloudinary } from 'cloudinary'

export function configureCloudinary() {
	const cloudName = String(process.env.CLOUDINARY_CLOUD_NAME || '').trim()
	const apiKey = String(process.env.CLOUDINARY_API_KEY || '').trim()
	const apiSecret = String(process.env.CLOUDINARY_API_SECRET || '').trim()

	if (!cloudName || !apiKey || !apiSecret) {
		return null
	}

	cloudinary.config({
		cloud_name: cloudName,
		api_key: apiKey,
		api_secret: apiSecret,
		secure: true,
	})

	return cloudinary
}

export { cloudinary }
