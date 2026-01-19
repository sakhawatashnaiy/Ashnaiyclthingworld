import { Link } from 'react-router-dom'
import MotionPage from '../../components/MotionPage.jsx'
import { useDeleteProductMutation, useGetProductsQuery } from '../../app/api/apiSlice.js'
import { formatPrice } from '../../utils/formatPrice.js'

export default function AdminProducts() {
	const { data: products = [], isLoading, isError } = useGetProductsQuery()
	const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()

	async function onDelete(id, title) {
		const ok = window.confirm(`Delete "${title || 'this product'}"?`)
		if (!ok) return
		try {
			await deleteProduct(id).unwrap()
		} catch {
			// keep minimal; RTK Query error will show via console
		}
	}

	return (
		<MotionPage>
			<div className="space-y-4">
				<div className="glass p-6">
					<div className="text-xl font-semibold text-white">Products</div>
					<div className="mt-1 text-sm text-white/75">Manage store products in MongoDB.</div>
				</div>

				{isLoading ? <div className="glass p-6">Loading…</div> : null}
				{isError ? <div className="glass p-6">Failed to load products.</div> : null}

				{!isLoading && !isError ? (
					<div className="glass overflow-hidden">
						<div className="overflow-x-auto">
							<table className="w-full text-sm">
								<thead className="bg-white/10 text-left text-xs text-white/70">
									<tr>
										<th className="px-4 py-3">Title</th>
										<th className="px-4 py-3">Category</th>
										<th className="px-4 py-3">Price</th>
										<th className="px-4 py-3">Actions</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-white/50">
									{products.map((p) => {
										const id = p._id || p.id
										return (
											<tr key={id}>
												<td className="px-4 py-3 font-medium text-white">{p.title}</td>
												<td className="px-4 py-3 text-white/80">{p.category}</td>
												<td className="px-4 py-3 text-white/80">{formatPrice(p.price)}</td>
												<td className="px-4 py-3">
													<div className="flex flex-wrap gap-2">
														<Link to={`/admin/products/${id}`} className="btn-ghost">Details</Link>
														<button
															type="button"
															className={`btn-ghost ${isDeleting ? 'opacity-60' : ''}`}
															disabled={isDeleting}
															onClick={() => onDelete(id, p.title)}
														>
															Delete
														</button>
													</div>
												</td>
											</tr>
										)
									})}
								</tbody>
							</table>
						</div>
					</div>
				) : null}
			</div>
		</MotionPage>
	)
}
