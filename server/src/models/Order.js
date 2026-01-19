import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema(
	{
		productId: { type: String, required: true },
		title: { type: String, required: true },
		price: { type: Number, required: true },
		quantity: { type: Number, required: true, min: 1 },
		image: { type: String, default: '' },
	},
	{ _id: false },
)

const orderSchema = new mongoose.Schema(
	{
		user: {
			email: { type: String, required: true, lowercase: true, trim: true },
			name: { type: String, default: '' },
		},
		shipping: {
			name: { type: String, required: true },
			address: { type: String, required: true },
			city: { type: String, required: true },
			phone: { type: String, required: true },
		},
		payment: {
			method: {
				type: String,
				enum: ['card', 'easypaisa', 'jazzcash', 'cod'],
				required: true,
			},
			status: {
				type: String,
				enum: ['unpaid', 'paid', 'refunded'],
				default: 'unpaid',
			},
		},
		items: { type: [orderItemSchema], required: true },
		total: { type: Number, required: true },
		status: {
			type: String,
			enum: ['Placed', 'Pending', 'Shipped', 'Delivered', 'Cancelled'],
			default: 'Placed',
		},
	},
	{ timestamps: true },
)

export const Order = mongoose.model('Order', orderSchema)
