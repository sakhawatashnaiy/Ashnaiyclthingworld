import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Loader from '../components/Loader.jsx'
import MotionPage from '../components/MotionPage.jsx'
import ProductCard from '../features/products/ProductCard.jsx'
import { useGetProductsQuery } from '../app/api/apiSlice.js'

export default function Shop() {
	const fadeUp = {
		hidden: { opacity: 0, y: 18 },
		show: { opacity: 1, y: 0 },
	}

	const location = useLocation()
	const navigate = useNavigate()
	const { data: products = [], isLoading } = useGetProductsQuery()

	const urlQuery = useMemo(() => {
		const params = new URLSearchParams(location.search)
		return params.get('q') || ''
	}, [location.search])

	const [query, setQuery] = useState(urlQuery)

	useEffect(() => {
		setQuery(urlQuery)
	}, [urlQuery])

	const filteredProducts = useMemo(() => {
		const q = query.trim().toLowerCase()
		if (!q) return products
		return products.filter((p) => {
			const title = String(p.title || '').toLowerCase()
			const category = String(p.category || '').toLowerCase()
			return title.includes(q) || category.includes(q)
		})
	}, [products, query])

	function submitSearch(e) {
		e.preventDefault()
		const q = query.trim()
		if (!q) {
			navigate('/shop', { replace: true })
			return
		}
		navigate(`/shop?q=${encodeURIComponent(q)}`, { replace: true })
	}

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
							SHOP 2026
						</p>
						<h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
							Shop
						</h1>
						<p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-white sm:text-lg">
							Browse our latest collection — search by name or category.
						</p>
						<form
							onSubmit={submitSearch}
							className="mx-auto mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
						>
							<input
								type="search"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder="Search by name or category…"
								className="input h-11 w-full py-3 sm:w-auto sm:flex-1"
								aria-label="Search products"
							/>
							<button type="submit" className="btn-primary w-full sm:w-auto">
								Search
							</button>
						</form>
					</div>
				</motion.section>

				<section className="container-app">
					<div className="grid gap-3 sm:gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
						{isLoading ? (
							<Loader label="Loading products…" />
						) : products.length === 0 ? (
							<div className="glass p-6 text-sm text-white sm:col-span-2 md:col-span-3 lg:col-span-4">
								No products yet.
							</div>
						) : filteredProducts.length === 0 ? (
							<div className="glass p-6 text-sm text-white sm:col-span-2 md:col-span-3 lg:col-span-4">
								No products match “{query.trim()}”.
							</div>
						) : (
							filteredProducts.map((p) => (
								<ProductCard key={p._id || p.id} product={p} />
							))
						)}
					</div>
				</section>
			</div>
		</MotionPage>
	)
}

