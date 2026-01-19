import { Order } from '../models/Order.js'
import { isAdminRole } from '../middleware/auth.js'

export async function listOrders(req, res) {
	const { email } = req.query
	const filter = {}
	const requesterEmail = String(req.user?.email || '').toLowerCase()
	const requesterRole = req.user?.role

	if (isAdminRole(requesterRole)) {
		if (email) filter['user.email'] = String(email).toLowerCase()
	} else {
		filter['user.email'] = requesterEmail
	}

	const orders = await Order.find(filter).sort({ createdAt: -1 }).lean()
	res.json(orders)
}

export async function createOrder(req, res) {
	const { user, shipping, payment, items, total } = req.body

	if (!shipping?.name || !shipping?.address || !shipping?.city || !shipping?.phone) {
		return res.status(400).json({ message: 'Shipping is required' })
	}
	if (!payment?.method) {
		return res.status(400).json({ message: 'Payment method is required' })
	}
	if (!Array.isArray(items) || items.length === 0) {
		return res.status(400).json({ message: 'Order items are required' })
	}

	const email = String(req.user?.email || user?.email || 'user@example.com').toLowerCase()
	const name = String(req.user?.name || user?.name || shipping.name || '')

	const created = await Order.create({
		user: { email, name },
		shipping,
		payment,
		items,
		total: Number(total || 0),
		status: 'Placed',
	})

	res.status(201).json(created)
}

export async function updateOrder(req, res) {
	const requesterRole = req.user?.role
	if (!isAdminRole(requesterRole)) {
		return res.status(403).json({ message: 'Forbidden' })
	}

	const { status, paymentStatus } = req.body
	const patch = {}
	if (status != null) patch.status = status
	if (paymentStatus != null) patch['payment.status'] = paymentStatus

	const updated = await Order.findByIdAndUpdate(req.params.id, patch, { new: true }).lean()
	if (!updated) return res.status(404).json({ message: 'Order not found' })
	return res.json(updated)
}
