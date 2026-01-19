import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import MotionPage from '../../components/MotionPage.jsx'
import { useCreateProductMutation, useUploadImageMutation } from '../../app/api/apiSlice.js'
import { logout } from '../../features/auth/authSlice.js'

export default function AdminAddProduct() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const token = useSelector((state) => state.auth.token)
	const user = useSelector((state) => state.auth.user)
	const [title, setTitle] = useState('')
	const [price, setPrice] = useState('')
	const [category, setCategory] = useState('')
	const [description, setDescription] = useState('')
	const [imageFile, setImageFile] = useState(null)
	const [message, setMessage] = useState('')

	const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation()
	const [createProduct, { isLoading: isCreating }] = useCreateProductMutation()
	const busy = isUploading || isCreating

	async function onSubmit(e) {
		e.preventDefault()
		setMessage('')

		if (!title.trim() || !category.trim() || !price || !imageFile) {
			setMessage('Title, category, price and image are required.')
			return
		}

		if (!token) {
			setMessage('You are not logged in. Please sign in as admin to create products.')
			return
		}

		try {
			const formData = new FormData()
			formData.append('image', imageFile)
			const uploaded = await uploadImage(formData).unwrap()

			await createProduct({
				title: title.trim(),
				price: Number(price),
				category: category.trim(),
				description: description.trim(),
				imageUrl: uploaded.url,
				imagePublicId: uploaded.publicId,
			}).unwrap()

			setTitle('')
			setPrice('')
			setCategory('')
			setDescription('')
			setImageFile(null)
			setMessage('Product created.')
		} catch (err) {
			const status = err?.status || err?.data?.status
			const msg = err?.data?.message || err?.error || 'Failed to create product.'
			if (status === 401) {
				setMessage(msg || 'Unauthorized: please sign in again with an admin account.')
				dispatch(logout())
				navigate('/admin/login', { replace: true })
				return
			}
			if (status === 403) {
				setMessage(msg || 'Forbidden: your account does not have permission to create products.')
				dispatch(logout())
				navigate('/admin/login', { replace: true })
				return
			}
			setMessage(msg)
		}
	}

	return (
		<MotionPage>
			<div className="mx-auto w-full max-w-2xl">
				<div className="glass p-6 sm:p-8">
					<div className="text-xl font-semibold text-white">Add product</div>
					<div className="mt-1 text-xs text-white/70">
						{user?.role ? `Signed in as ${user.email} (${user.role})` : 'Admin privileges required'}
					</div>
					<div className="mt-1 text-sm text-white/70">Uploads image</div>

					<form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
						<div className="sm:col-span-2">
							<label className="text-xs text-white/70">Title</label>
							<input className="input mt-1" value={title} onChange={(e) => setTitle(e.target.value)} required />
						</div>

						<div>
							<label className="text-xs text-white/70">Category</label>
							<input className="input mt-1" value={category} onChange={(e) => setCategory(e.target.value)} required />
						</div>

						<div>
							<label className="text-xs text-white/70">Price</label>
							<input
								className="input mt-1"
								type="number"
								min="0"
								step="1"
								value={price}
								onChange={(e) => setPrice(e.target.value)}
								required
							/>
						</div>

						<div className="sm:col-span-2">
							<label className="text-xs text-white/70">Description</label>
							<textarea className="input mt-1 min-h-24" value={description} onChange={(e) => setDescription(e.target.value)} />
						</div>

						<div className="sm:col-span-2">
							<label className="text-xs text-white/70">Image</label>
							<input
								className="input mt-1 h-10 py-2"
								type="file"
								accept="image/*"
								onChange={(e) => setImageFile(e.target.files?.[0] || null)}
								required
							/>
						</div>

						<div className="sm:col-span-2 flex flex-wrap items-center gap-3">
							<button type="submit" className={`btn-primary ${busy ? 'opacity-60' : ''}`} disabled={busy}>
								{busy ? 'Saving…' : 'Create product'}
							</button>
							{message ? <div className="text-sm text-white/80">{message}</div> : null}
						</div>
					</form>
				</div>
			</div>
		</MotionPage>
	)
}
