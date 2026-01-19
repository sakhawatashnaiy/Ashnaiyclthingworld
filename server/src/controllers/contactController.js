import { ContactMessage } from '../models/ContactMessage.js'

export async function createContactMessage(req, res) {
	const name = String(req.body?.name || '').trim()
	const email = String(req.body?.email || '').trim().toLowerCase()
	const message = String(req.body?.message || '').trim()

	if (!name || !email || !message) {
		return res.status(400).json({ message: 'Name, email, and message are required.' })
	}
	if (!email.includes('@')) {
		return res.status(400).json({ message: 'Please enter a valid email address.' })
	}

	const created = await ContactMessage.create({
		name,
		email,
		message,
		meta: {
			ip: String(req.ip || ''),
			userAgent: String(req.get('user-agent') || ''),
		},
	})

	return res.status(201).json({ ok: true, id: created._id })
}
