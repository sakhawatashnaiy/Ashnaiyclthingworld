import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { configureCloudinary } from './config/cloudinary.js'
import { connectDb } from './config/db.js'
import { authRouter } from './routes/authRoutes.js'
import { contactRouter } from './routes/contactRoutes.js'
import { ordersRouter } from './routes/ordersRoutes.js'
import { productsRouter } from './routes/productsRoutes.js'
import { uploadRouter } from './routes/uploadRoutes.js'
import { usersRouter } from './routes/usersRoutes.js'

// Load server/.env reliably even when the process is started from a different CWD.
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.join(__dirname, '..', '.env') })

const app = express()

app.use(morgan('dev'))
app.use(express.json({ limit: '2mb' }))

const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
	.split(',')
	.map((s) => s.trim())
	.filter(Boolean)

app.use(
	cors({
		origin: (origin, cb) => {
			if (!origin) return cb(null, true)
			if (allowedOrigins.length === 0) return cb(null, true)
			if (allowedOrigins.includes(origin)) return cb(null, true)
			return cb(new Error(`CORS blocked for origin: ${origin}`))
		},
		credentials: true,
	}),
)

app.get('/api/health', (req, res) => {
	res.json({
		ok: true,
		mongo: {
			readyState: mongoose.connection.readyState,
			state:
				mongoose.connection.readyState === 1
					? 'connected'
					: mongoose.connection.readyState === 2
						? 'connecting'
						: mongoose.connection.readyState === 0
							? 'disconnected'
							: 'unknown',
		},
	})
})

function requireMongo(req, res, next) {
	if (mongoose.connection.readyState !== 1) {
		return res.status(503).json({
			message: 'Database not connected. Check MONGODB_URI and MongoDB network access.',
		})
	}
	next()
}

app.use('/api/products', requireMongo, productsRouter)
app.use('/api/orders', requireMongo, ordersRouter)
app.use('/api/auth', requireMongo, authRouter)
app.use('/api/users', requireMongo, usersRouter)
app.use('/api/upload', requireMongo, uploadRouter)
app.use('/api/contact', requireMongo, contactRouter)

app.use((err, req, res, next) => {
	// eslint-disable-next-line no-console
	console.error(err)
	const status =
		Number(err?.statusCode || err?.status) || (err?.name === 'MulterError' ? 400 : 500)
	const message = err?.message || 'Server error'
	res.status(status).json({ message })
})

const port = Number(process.env.PORT || 5000)

async function start() {
	try {
		await connectDb()
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('MongoDB failed to connect. Server will start but DB routes will return 503.')
		// eslint-disable-next-line no-console
		console.error(err?.message || err)
	}
	const configured = configureCloudinary()
	if (!configured) {
		// eslint-disable-next-line no-console
		console.warn('Cloudinary not configured: /api/upload will not work until env vars are set')
	} else {
		try {
			await configured.api.ping()
			// eslint-disable-next-line no-console
			console.log('Cloudinary configured: credentials look valid')
		} catch (err) {
			// eslint-disable-next-line no-console
			console.warn(
				'Cloudinary configured but credentials failed validation (check CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET in server/.env)',
			)
			const httpCode = err?.error?.http_code
			const cloudinaryMessage = err?.error?.message
			// eslint-disable-next-line no-console
			console.warn(
				cloudinaryMessage
					? `Cloudinary error${httpCode ? ` (${httpCode})` : ''}: ${cloudinaryMessage}`
					: err?.message || 'Cloudinary validation failed',
			)
		}
	}
	const server = app.listen(port, () => {
		// eslint-disable-next-line no-console
		console.log(`API listening on http://localhost:${port}`)
	})

	server.on('error', (err) => {
		if (err?.code === 'EADDRINUSE') {
			// eslint-disable-next-line no-console
			console.error(`Port ${port} is already in use. Stop the other server or change PORT in server/.env.`)
			process.exit(1)
		}
		// eslint-disable-next-line no-console
		console.error(err)
		process.exit(1)
	})
}

start().catch((err) => {
	// eslint-disable-next-line no-console
	if (err?.code === 'EADDRINUSE') {
		console.error(`Port ${port} is already in use. Stop the other server or change PORT in .env.`)
	} else {
		console.error(err)
	}
	process.exit(1)
})
