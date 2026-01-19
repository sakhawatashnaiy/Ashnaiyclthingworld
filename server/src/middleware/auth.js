import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import { User } from '../models/User.js'

function getTokenFromHeader(req) {
	const header = req.headers?.authorization || req.headers?.Authorization
	if (!header) return null
	const value = String(header)
	const match = value.match(/^Bearer\s+(.+)$/i)
	return match?.[1] || null
}

function getJwtSecret() {
	return process.env.JWT_SECRET || 'dev-secret-change-me'
}

function isDevAdminEnabled() {
	return (
		process.env.NODE_ENV === 'development' &&
		String(process.env.ALLOW_DEV_ADMIN || '').trim().toLowerCase() === 'true'
	)
}

export function requireAuth() {
	return async function requireAuthMiddleware(req, res, next) {
		try {
			if (mongoose.connection.readyState !== 1) {
				return res.status(503).json({
					message: 'Database not connected. Check MONGODB_URI and MongoDB network access.',
				})
			}

			const token = getTokenFromHeader(req)
			if (!token) return res.status(401).json({ message: 'Missing Authorization header' })

			// Dev-only escape hatch to unblock local admin flows when the client is in dev-fallback mode.
			// When enabled, a token value of "dev-token" is treated as an admin user.
			if (isDevAdminEnabled() && token === 'dev-token') {
				req.user = {
					_id: 'dev-admin',
					email: 'dev-admin@local',
					name: 'Dev Admin',
					role: 'admin',
				}
				return next()
			}

			const payload = jwt.verify(token, getJwtSecret())
			const userId = payload?.sub
			if (!userId) return res.status(401).json({ message: 'Invalid token' })

			const user = await User.findById(userId).lean()
			if (!user) return res.status(401).json({ message: 'User not found' })

			req.user = user
			return next()
		} catch (err) {
			const message =
				process.env.NODE_ENV === 'development' && err?.message
					? `Unauthorized: ${err.message}`
					: 'Unauthorized'
			return res.status(401).json({ message })
		}
	}
}

export function requireRole(allowedRoles = []) {
	const allowed = new Set(allowedRoles)
	return function requireRoleMiddleware(req, res, next) {
		const role = req.user?.role
		if (!role || !allowed.has(role)) {
			return res.status(403).json({ message: 'Forbidden' })
		}
		return next()
	}
}

export function isAdminRole(role) {
	return role === 'owner' || role === 'admin' || role === 'manager'
}
