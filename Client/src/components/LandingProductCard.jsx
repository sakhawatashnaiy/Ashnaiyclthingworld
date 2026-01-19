import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

import { addToCart } from '../features/cart/cartSlice.js'
import { formatPrice } from '../utils/formatPrice.js'


export default function LandingProductCard({ product }) {
	const dispatch = useDispatch()
	const productId = product?._id || product?.id
	const imageUrl = product?.image?.url || product?.image

	const handleQuickAdd = (event) => {
		event.preventDefault()
		event.stopPropagation()
		dispatch(
			addToCart({
				productId,
				title: product.title,
				price: product.price,
				image: imageUrl,
			}),
		)
	}

	return (
		<motion.div
			initial={{ opacity: 0, y: 18 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.55, ease: 'easeOut' }}
			className="group"
		>
			<Link to={`/product/${productId}`} className="block">
				<div className="glass overflow-hidden shadow-xl hover:shadow-amber-400/30 transition-shadow duration-500">
					<div className="relative h-52 overflow-hidden sm:h-60 lg:h-56">
						<motion.img
							src={imageUrl}
							alt={product.title}
							loading="lazy"
							className="h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
							whileHover={{ scale: 1.09 }}
							transition={{ duration: 0.7, ease: 'easeOut' }}
						/>

						<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

						<motion.button
							type="button"
							onClick={handleQuickAdd}
							initial={{ opacity: 0, y: 10 }}
							whileHover={{ y: -2 }}
							transition={{ duration: 0.35, ease: 'easeOut' }}
							className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-red-500 px-5 py-2 text-xs font-bold text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"
							aria-label="Quick add"
						>
							<Plus className="h-4 w-4" />
							Quick Add
						</motion.button>
					</div>

					<div className="space-y-2 p-4">
						<div className="text-xs font-bold uppercase tracking-widest text-white/80 drop-shadow">{product.category}</div>
						<div className="line-clamp-1 text-base font-extrabold text-white drop-shadow-lg">
							{product.title}
						</div>
						<div className="text-sm font-bold text-amber-500 drop-shadow">
							{formatPrice(product.price)}
						</div>
					</div>
				</div>
			</Link>
		</motion.div>
	)
}
