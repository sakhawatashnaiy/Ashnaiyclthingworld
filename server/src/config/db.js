import mongoose from 'mongoose'

function maskMongoUri(uri) {
	try {
		const parsed = new URL(uri)
		if (parsed.username || parsed.password) {
			parsed.username = parsed.username ? '***' : ''
			parsed.password = parsed.password ? '***' : ''
		}
		return parsed.toString()
	} catch {
		return uri
	}
}

export async function connectDb() {
	const uri = process.env.MONGODB_URI
	if (!uri) throw new Error('MONGODB_URI is required')

	mongoose.set('strictQuery', true)

	mongoose.connection.on('connected', () => {
		// eslint-disable-next-line no-console
		console.log(`MongoDB connected: ${maskMongoUri(uri)}`)
	})
	mongoose.connection.on('error', (err) => {
		// eslint-disable-next-line no-console
		console.error('MongoDB connection error:', err?.message || err)
	})
	mongoose.connection.on('disconnected', () => {
		// eslint-disable-next-line no-console
		console.warn('MongoDB disconnected')
	})

	await mongoose.connect(uri)
	return mongoose.connection
}
