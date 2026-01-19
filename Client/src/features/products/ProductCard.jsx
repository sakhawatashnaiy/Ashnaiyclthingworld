import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/formatPrice.js'

export default function ProductCard({ product }) {
	const productId = product?._id || product?.id
	const imageUrl = product?.image?.url || product?.image
	const title = String(product?.title || '')
	const category = String(product?.category || '')

	return (
		<motion.div
			whileHover={{ y: -6, scale: 1.02 }}
			transition={{ type: 'spring', stiffness: 320, damping: 22 }}
			className="glass group flex h-full flex-col overflow-hidden shadow-xl hover:shadow-blue-500/20"
		>
			<Link to={`/product/${productId}`} className="flex h-full flex-col">
				<div className="relative h-32 w-full overflow-hidden sm:h-52 lg:h-56">
					<motion.img
						src={imageUrl}
						alt={title || 'Product'}
						className="h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
						loading="lazy"
						whileHover={{ scale: 1.05 }}
						transition={{ duration: 0.4, ease: 'easeOut' }}
					/>
					<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-900/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
				</div>
				<div className="flex flex-1 flex-col gap-1 p-2.5 sm:gap-2 sm:p-4">
					<div className="line-clamp-1 text-[10px] font-bold uppercase tracking-widest text-white/75 drop-shadow sm:text-xs">
						{category}
					</div>
					<div className="line-clamp-2 min-h-[2.1rem] text-[13px] font-extrabold leading-snug text-white drop-shadow-lg sm:min-h-[2.75rem] sm:text-base">
						{title}
					</div>
					<div className="mt-auto text-[13px] font-bold text-amber-500 drop-shadow sm:text-sm">
						{formatPrice(product.price)}
					</div>
				</div>
			</Link>
		</motion.div>
	)
}
