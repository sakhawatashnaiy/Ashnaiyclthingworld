import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
	{
		name: { type: String, trim: true, required: true },
		email: { type: String, trim: true, lowercase: true, unique: true, required: true },
		passwordHash: { type: String, required: true },
		role: {
			type: String,
			enum: ['customer', 'manager', 'admin', 'owner'],
			default: 'customer',
		},
	},
	{ timestamps: true },
)

userSchema.set('toJSON', {
	transform: (doc, ret) => {
		delete ret.passwordHash
		return ret
	},
})

export const User = mongoose.models.User || mongoose.model('User', userSchema)
