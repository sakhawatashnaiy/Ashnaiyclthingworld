import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, trim: true, lowercase: true },
		message: { type: String, required: true, trim: true, maxlength: 5000 },
		meta: {
			ip: { type: String, default: '' },
			userAgent: { type: String, default: '' },
		},
	},
	{ timestamps: true },
)

export const ContactMessage =
	mongoose.models.ContactMessage || mongoose.model('ContactMessage', contactMessageSchema)
