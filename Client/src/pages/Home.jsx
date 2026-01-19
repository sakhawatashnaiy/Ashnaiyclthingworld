import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Image from '../assets/images/Boysoutfit9.PNG'
import MotionPage from '../components/MotionPage.jsx'
import LandingProductCard from '../components/LandingProductCard.jsx'
import Loader from '../components/Loader.jsx'
import { useGetProductsQuery } from '../app/api/apiSlice.js'

export default function Home() {
	const { data: products = [], isLoading } = useGetProductsQuery()
	const gridItems = products.slice(0, 16)

	return (
		<MotionPage>
			<div className="space-y-16 pb-20 sm:space-y-20">
				{/* Hero */}
				<section className="relative">
					<div className="relative min-h-[72vh] flex items-stretch overflow-hidden">
						<img
							src={Image}
							alt="Spring/Summer 2026"
							className="absolute inset-3 h-full w-full object-cover scale-105 brightness-70 max-sm:brightness-75"
							loading="lazy"
						/>
						<div className="absolute inset-0 bg-gradient-to-br from-blue-800/80 via-amber-400/10 to-red-900/80 opacity-90 max-sm:from-blue-950/85 max-sm:via-blue-500/15 max-sm:to-slate-950/85 max-sm:opacity-95" />
						<div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent max-sm:from-black/75 max-sm:via-black/35" />

						<div className="relative z-10 flex min-h-[72vh] items-end">
							<div className="container-app px-6 py-10 sm:px-10 sm:py-14">
								<motion.div
									initial={{ opacity: 0, y: 24 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.7, ease: 'easeOut' }}
									className="max-w-2xl"
								>
									<motion.div
										initial={{ opacity: 0, x: -40 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
										className="text-xs font-bold tracking-widest text-blue-200/80 drop-shadow-lg uppercase sm:text-white"
									>
										SPRING/SUMMER 2026
									</motion.div>
									<motion.h1
										initial={{ opacity: 0, y: 30 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
										className="mt-3 text-5xl font-extrabold leading-tight text-white drop-shadow-2xl brightness-95 sm:text-7xl"
									>
										The Future of Fashion
									</motion.h1>
									<motion.p
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
										className="mt-5 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl drop-shadow-lg"
									>
										Clean silhouettes. Premium materials. Effortless luxury for every day. Step into 2026.
									</motion.p>
									<motion.div
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.7, duration: 0.7, ease: 'easeOut' }}
										className="mt-8 flex flex-wrap items-center gap-4"
									>
										<Link to="/shop" className="btn-primary text-lg px-8 py-4 shadow-xl animate-pulse hover:animate-none">
											Shop Now
											<ArrowRight className="ml-2 h-5 w-5" />
										</Link>
										<Link to="/gallery" className="btn-ghost text-lg px-8 py-4 shadow-lg">
											View Lookbook
										</Link>
									</motion.div>
								</motion.div>
							</div>
						</div>
					</div>
				</section>

				{/* Product Grid */}
				<section className="container-app">
					<div className="flex items-end justify-between gap-4">
						<div>
							<h2 className="text-[15px] font-semibold text-white">Featured</h2>
							<p className="mt-1 text-sm text-white/75">A curated edit of best-sellers and new arrivals.</p>
						</div>
						<Link to="/shop" className="text-sm font-medium text-white/80 hover:text-white">
							Shop All
						</Link>
					</div>

					<div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
						{isLoading ? (
							<div className="sm:col-span-2 lg:col-span-4">
								<Loader label="Loading products…" />
							</div>
						) : gridItems.length === 0 ? (
							<div className="glass p-6 text-sm text-white/75 sm:col-span-2 lg:col-span-4">
								No products yet. Add products from the backend.
							</div>
						) : (
							gridItems.map((p) => (
								<LandingProductCard key={p._id || p.id} product={p} />
							))
						)}
					</div>
				</section>

				{/* Newsletter */}
				<section className="container-app">
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.45, ease: 'easeOut' }}
						className="glass-strong p-8 sm:p-12"
					>
						<div className="grid items-center gap-8 lg:grid-cols-2">
							<div>
								<h2 className="text-2xl font-semibold text-white sm:text-3xl">Newsletter</h2>
								<p className="mt-2 text-sm text-white/75 sm:text-base">
									Get early access to drops, exclusive edits, and styling notes.
								</p>
							</div>
							<form className="flex flex-col gap-3 sm:flex-row">
								<input
									type="email"
									placeholder="Enter your email"
									className="input flex-1"
									required
								/>
								<button type="submit" className="btn-primary">
									Subscribe
								</button>
							</form>
						</div>
					</motion.div>
				</section>
			</div>
		</MotionPage>
	)
}

