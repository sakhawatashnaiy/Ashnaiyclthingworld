import { Link, useNavigate, useParams } from 'react-router-dom'
import MotionPage from '../../components/MotionPage.jsx'
import { useDeleteProductMutation, useGetProductQuery } from '../../app/api/apiSlice.js'
import { formatPrice } from '../../utils/formatPrice.js'

export default function AdminProductDetails() {
	const { id } = useParams()
	const navigate = useNavigate()
	const { data: product, isLoading, isError } = useGetProductQuery(id)
	const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()

	async function onDelete() {
		const ok = window.confirm('Delete this product?')
		if (!ok) return
		try {
			await deleteProduct(id).unwrap()
			navigate('/admin/products', { replace: true })
		} catch {
			// keep minimal
		}
	}

	return (
		<MotionPage>
			<div className="space-y-4">
				<div className="glass p-6">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<div>
							<div className="text-xl font-semibold">Product details</div>
							<div className="mt-1 text-sm text-white/75">Review product stored in MongoDB.</div>
						</div>
						<Link to="/admin/products" className="btn-ghost">Back</Link>
					</div>
				</div>

				{isLoading ? <div className="glass p-6">Loading…</div> : null}
				{isError ? <div className="glass p-6">Failed to load product.</div> : null}

				{product ? (
					<div className="glass p-6">
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="sm:col-span-2">
								<div className="text-xs text-blue-200/80 sm:text-white/60">Title</div>
								<div className="mt-1 text-lg font-semibold text-white">{product.title}</div>
							</div>

							<div>
								<div className="text-xs text-blue-200/80 sm:text-white/60">Category</div>
								<div className="mt-1 text-sm text-white/80">{product.category}</div>
							</div>

							<div>
								<div className="text-xs text-blue-200/80 sm:text-white/60">Price</div>
								<div className="mt-1 text-sm text-white/80">{formatPrice(product.price)}</div>
							</div>

							<div className="sm:col-span-2">
								<div className="text-xs text-blue-200/80 sm:text-white/60">Description</div>
								<div className="mt-1 text-sm text-white/75">{product.description || '—'}</div>
							</div>

							{product?.image?.url ? (
								<div className="sm:col-span-2">
									<div className="text-xs text-blue-200/80 sm:text-white/60">Image</div>
									<img
										alt={product.title}
										src={product.image.url}
										className="mt-2 h-56 w-full rounded-2xl object-cover"
									/>
								</div>
							) : null}
						</div>

						<div className="mt-6">
							<button
								type="button"
								className={`btn-ghost ${isDeleting ? 'opacity-60' : ''}`}
								disabled={isDeleting}
								onClick={onDelete}
							>
								Delete product
							</button>
						</div>
					</div>
				) : null}
			</div>
		</MotionPage>
	)
}
