import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true },
		price: { type: Number, required: true, min: 0 },
		category: { type: String, required: true, trim: true },
		description: { type: String, default: '', trim: true },
		discountPercent: { type: Number, default: 0, min: 0, max: 90 },
		stock: { type: Number, default: 0, min: 0 },
		sizes: { type: [String], default: [] },
		colors: { type: [String], default: [] },
		featured: { type: Boolean, default: false },
		trending: { type: Boolean, default: false },
		image: {
			url: { type: String, required: true },
			publicId: { type: String, default: '' },
		},
		images: {
			type: [
				{
					url: { type: String, required: true },
					publicId: { type: String, default: '' },
				},
			],
			default: [],
		},
	},
	{ timestamps: true },
)

export const Product = mongoose.model('Product', productSchema)
