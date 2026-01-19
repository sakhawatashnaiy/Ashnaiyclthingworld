import { Product } from '../models/Product.js'

export async function listProducts(req, res) {
	const { q, category } = req.query

	const filter = {}
	if (category) filter.category = category
	if (q) {
		filter.$or = [
			{ title: { $regex: q, $options: 'i' } },
			{ category: { $regex: q, $options: 'i' } },
		]
	}

	const items = await Product.find(filter).sort({ createdAt: -1 }).lean()
	res.json(items)
}

export async function getProduct(req, res) {
	const item = await Product.findById(req.params.id).lean()
	if (!item) return res.status(404).json({ message: 'Product not found' })
	res.json(item)
}

export async function createProduct(req, res) {
	const {
		title,
		price,
		category,
		description,
		imageUrl,
		imagePublicId,
		images,
		discountPercent,
		stock,
		sizes,
		colors,
		featured,
		trending,
	} = req.body

	const normalizedImages = Array.isArray(images)
		? images
				.map((img) => ({
					url: String(img?.url || '').trim(),
					publicId: String(img?.publicId || '').trim(),
				}))
				.filter((img) => Boolean(img.url))
		: []

	const primaryImageUrl = String(imageUrl || normalizedImages?.[0]?.url || '').trim()
	const primaryImagePublicId = String(imagePublicId || normalizedImages?.[0]?.publicId || '').trim()

	if (!title || price == null || !category || !primaryImageUrl) {
		return res
			.status(400)
			.json({ message: 'title, price, category, and an image are required' })
	}

	const created = await Product.create({
		title,
		price,
		category,
		description: description || '',
		discountPercent: Number(discountPercent || 0),
		stock: Number(stock || 0),
		sizes: Array.isArray(sizes) ? sizes.map(String) : [],
		colors: Array.isArray(colors) ? colors.map(String) : [],
		featured: Boolean(featured),
		trending: Boolean(trending),
		image: { url: primaryImageUrl, publicId: primaryImagePublicId || '' },
		images: normalizedImages.length ? normalizedImages : [{ url: primaryImageUrl, publicId: primaryImagePublicId || '' }],
	})
	res.status(201).json(created)
}

export async function updateProduct(req, res) {
	const {
		title,
		price,
		category,
		description,
		imageUrl,
		imagePublicId,
		images,
		discountPercent,
		stock,
		sizes,
		colors,
		featured,
		trending,
	} = req.body

	const patch = {}
	if (title != null) patch.title = title
	if (price != null) patch.price = price
	if (category != null) patch.category = category
	if (description != null) patch.description = description
	if (discountPercent != null) patch.discountPercent = Number(discountPercent || 0)
	if (stock != null) patch.stock = Number(stock || 0)
	if (sizes != null) patch.sizes = Array.isArray(sizes) ? sizes.map(String) : []
	if (colors != null) patch.colors = Array.isArray(colors) ? colors.map(String) : []
	if (featured != null) patch.featured = Boolean(featured)
	if (trending != null) patch.trending = Boolean(trending)

	if (images != null) {
		const normalizedImages = Array.isArray(images)
			? images
					.map((img) => ({
						url: String(img?.url || '').trim(),
						publicId: String(img?.publicId || '').trim(),
					}))
					.filter((img) => Boolean(img.url))
			: []
		patch.images = normalizedImages
		if (normalizedImages[0]?.url) {
			patch.image = { url: normalizedImages[0].url, publicId: normalizedImages[0].publicId || '' }
		}
	}

	if (imageUrl != null) {
		patch.image = { url: imageUrl, publicId: imagePublicId || '' }
		if (patch.images == null) {
			patch.images = [{ url: String(imageUrl).trim(), publicId: String(imagePublicId || '').trim() }]
		}
	}

	const updated = await Product.findByIdAndUpdate(req.params.id, patch, { new: true })
	if (!updated) return res.status(404).json({ message: 'Product not found' })
	res.json(updated)
}

export async function deleteProduct(req, res) {
	const removed = await Product.findByIdAndDelete(req.params.id)
	if (!removed) return res.status(404).json({ message: 'Product not found' })
	res.json({ ok: true })
}
