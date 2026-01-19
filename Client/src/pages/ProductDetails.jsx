import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import { addToCart } from '../features/cart/cartSlice.js'
import { formatPrice } from '../utils/formatPrice.js'
import Loader from '../components/Loader.jsx'
import { useGetProductQuery } from '../app/api/apiSlice.js'

export default function ProductDetails() {
	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	const { id } = useParams()
	const { data: product, isLoading } = useGetProductQuery(id)
	const dispatch = useDispatch()

	const payload = useMemo(() => {
		if (!product) return null
		return {
			productId: product._id || product.id,
			title: product.title,
			price: product.price,
			image: product.image?.url || product.image,
		}
	}, [product])

	if (isLoading) {
		return (
			<MotionPage>
				<div className="space-y-14 py-10 sm:space-y-20 sm:py-14">
					<motion.section
						className="container-app"
						variants={fadeUp}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.65, ease: 'easeOut' }}
					>
						<div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
							<p className="text-xs font-semibold tracking-[0.35em] text-blue-200/80 sm:text-white/60">
								PRODUCT 2026
							</p>
							<h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
								Loading…
							</h1>
							<p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
								Fetching product details.
							</p>
						</div>
					</motion.section>

					<section className="container-app">
						<div className="glass p-6">
							<Loader label="Loading product…" />
						</div>
					</section>
				</div>
			</MotionPage>
		)
	}

	if (!product) {
		return (
			<MotionPage>
				<div className="space-y-14 py-10 sm:space-y-20 sm:py-14">
					<motion.section
						className="container-app"
						variants={fadeUp}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.65, ease: 'easeOut' }}
					>
						<div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
							<p className="text-xs font-semibold tracking-[0.35em] text-blue-200/80 sm:text-white/60">
								PRODUCT 2026
							</p>
							<h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
								Product not found
							</h1>
							<p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
								This item may have been removed.
							</p>
							<div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
								<Link to="/shop" className="btn-primary w-full sm:w-auto">
									Back to Shop
								</Link>
							</div>
						</div>
					</motion.section>

					<section className="container-app">
						<div className="glass p-6">
							<div className="text-lg font-semibold text-white">Product not found</div>
							<div className="mt-2 text-sm text-white">
								Please go back to the shop.
							</div>
							<div className="mt-4">
								<Link to="/shop" className="btn-primary">
									Back to Shop
								</Link>
							</div>
						</div>
					</section>
				</div>
			</MotionPage>
		)
	}

	return (
		<MotionPage>
			<div className="space-y-10 py-8 sm:space-y-20 sm:py-14">
				<motion.section
					className="container-app"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true, amount: 0.25 }}
					transition={{ duration: 0.65, ease: 'easeOut' }}
				>
					<div className="glass-strong mx-auto max-w-5xl p-6 text-center sm:p-10">
						<p className="text-xs font-semibold tracking-[0.35em] text-white/80">
							{(product.category || 'PRODUCT').toString().toUpperCase()}
						</p>
						<h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
							{product.title}
						</h1>
						<p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
							{product.description || 'Designed for daily luxury.'}
						</p>
						<div className="mt-6 flex w-full flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
							<button
								type="button"
								className="btn-primary w-full sm:w-auto"
								onClick={() => dispatch(addToCart(payload))}
							>
								Add to Cart · {formatPrice(product.price)}
							</button>
							<Link to="/cart" className="btn-ghost w-full sm:w-auto">
								Go to Cart
							</Link>
							<Link to="/shop" className="btn-ghost w-full sm:w-auto">
								Back to Shop
							</Link>
						</div>
					</div>
				</motion.section>

				<section className="container-app">
					<div className="grid gap-6 lg:grid-cols-2">
						<div className="glass overflow-hidden">
							<div className="aspect-video sm:aspect-[4/3]">
								<img
									src={product.image?.url || product.image}
									alt={product.title}
									className="h-full w-full object-cover"
								/>
							</div>
						</div>

						<div className="space-y-4">
							<div className="glass p-4 sm:p-6">
								<div className="text-sm font-semibold text-white">Details</div>
								<div className="mt-2 text-sm text-white">
									Category: <span className="font-semibold">{product.category}</span>
								</div>
								<div className="mt-1 text-sm text-white">
									Price:{' '}
									<span className="font-semibold">{formatPrice(product.price)}</span>
								</div>
							</div>

							<div className="glass p-4 sm:p-6">
								<div className="text-sm font-semibold text-white">Delivery</div>
								<div className="mt-1 text-sm text-white">
									Estimated delivery: 3–5 business days (demo).
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</MotionPage>
	)
}

