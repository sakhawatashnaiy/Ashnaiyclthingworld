import { User } from '../models/User.js'

export async function listUsers(req, res) {
	const users = await User.find({}).sort({ createdAt: -1 }).lean()
	res.json(
		users.map((u) => ({
			id: u._id,
			name: u.name,
			email: u.email,
			role: u.role,
			createdAt: u.createdAt,
			updatedAt: u.updatedAt,
		})),
	)
}

export async function updateUserRole(req, res) {
	const { role } = req.body
	if (!role || !['customer', 'manager', 'admin', 'owner'].includes(role)) {
		return res.status(400).json({ message: 'Invalid role' })
	}

	const updated = await User.findByIdAndUpdate(
		req.params.id,
		{ $set: { role } },
		{ new: true },
	).lean()
	if (!updated) return res.status(404).json({ message: 'User not found' })

	return res.json({ id: updated._id, name: updated.name, email: updated.email, role: updated.role })
}
