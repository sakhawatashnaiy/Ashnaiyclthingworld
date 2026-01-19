import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

function signToken(userId) {
	const secret = process.env.JWT_SECRET || 'dev-secret-change-me'
	return jwt.sign({ sub: String(userId) }, secret, { expiresIn: '7d' })
}

function normalizeEmail(email) {
	return String(email || '').trim().toLowerCase()
}

function getOwnerEmail() {
	return String(process.env.OWNER_EMAIL || '').trim().toLowerCase()
}

function getListFromEnv(key) {
	const raw = String(process.env[key] || '').trim()
	if (!raw) return []
	return raw
		.split(',')
		.map((s) => s.trim().toLowerCase())
		.filter(Boolean)
}

function isEmailInList(email, list) {
	const set = new Set(list)
	return set.has(String(email || '').toLowerCase())
}

function resolveRoleForEmail(email, currentRole) {
	const ownerEmail = getOwnerEmail()
	if (ownerEmail && email === ownerEmail) return 'owner'
	const adminEmails = getListFromEnv('ADMIN_EMAILS')
	if (isEmailInList(email, adminEmails)) return 'admin'
	const managerEmails = getListFromEnv('MANAGER_EMAILS')
	if (isEmailInList(email, managerEmails)) return 'manager'
	const allowDevAdmin = String(process.env.ALLOW_DEV_ADMIN || '').trim().toLowerCase() === 'true'
	if (process.env.NODE_ENV === 'development' && allowDevAdmin) return 'admin'
	return currentRole || 'customer'
}

export async function register(req, res) {
	const name = String(req.body?.name || '').trim()
	const email = normalizeEmail(req.body?.email)
	const password = String(req.body?.password || '')

	if (!name || !email || !password) {
		return res.status(400).json({ message: 'Name, email and password are required.' })
	}

	if (password.length < 6) {
		return res.status(400).json({ message: 'Password must be at least 6 characters.' })
	}

	const existing = await User.findOne({ email })
	if (existing) {
		return res.status(409).json({ message: 'Email is already registered.' })
	}

	const passwordHash = await bcrypt.hash(password, 10)
	const role = resolveRoleForEmail(email, 'customer')
	const user = await User.create({ name, email, passwordHash, role })
	const token = signToken(user._id)

	return res.status(201).json({
		user: { id: user._id, name: user.name, email: user.email, role: user.role },
		token,
	})
}

export async function login(req, res) {
	const email = normalizeEmail(req.body?.email)
	const password = String(req.body?.password || '')

	if (!email || !password) {
		return res.status(400).json({ message: 'Email and password are required.' })
	}

	const user = await User.findOne({ email })
	if (!user) {
		return res.status(401).json({ message: 'Invalid email or password.' })
	}

	const ok = await bcrypt.compare(password, user.passwordHash)
	if (!ok) {
		return res.status(401).json({ message: 'Invalid email or password.' })
	}

	const desiredRole = resolveRoleForEmail(user.email, user.role)
	if (desiredRole !== user.role) {
		await User.updateOne({ _id: user._id }, { $set: { role: desiredRole } })
		user.role = desiredRole
	}

	const token = signToken(user._id)
	return res.json({
		user: { id: user._id, name: user.name, email: user.email, role: user.role },
		token,
	})
}
