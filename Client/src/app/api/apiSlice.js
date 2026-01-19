import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

function normalizeBaseUrl(raw) {
	const value = String(raw ?? '').trim()
	if (!value) return '/api'
	return value.endsWith('/') ? value.slice(0, -1) : value
}

const baseUrl = normalizeBaseUrl(import.meta.env.VITE_API_URL || '/api')

export const apiSlice = createApi({
	reducerPath: 'api',
	baseQuery: fetchBaseQuery({
		baseUrl,
		prepareHeaders: (headers, { getState }) => {
			const state = getState()
			const token = state?.auth?.token
			if (token) headers.set('authorization', `Bearer ${token}`)
			return headers
		},
	}),
	tagTypes: ['Product', 'Order'],
	endpoints: (builder) => ({
		registerUser: builder.mutation({
			query: (body) => ({
				url: '/auth/register',
				method: 'POST',
				body,
			}),
		}),
		loginUser: builder.mutation({
			query: (body) => ({
				url: '/auth/login',
				method: 'POST',
				body,
			}),
		}),
		getProducts: builder.query({
			query: (params) => {
				const q = params?.q?.trim()
				return q ? `/products?q=${encodeURIComponent(q)}` : '/products'
			},
			providesTags: (result) =>
				result
					? [
						...result.map((p) => ({ type: 'Product', id: p._id || p.id })),
						{ type: 'Product', id: 'LIST' },
					]
					: [{ type: 'Product', id: 'LIST' }],
		}),
		getProduct: builder.query({
			query: (id) => `/products/${id}`,
			providesTags: (result, error, id) => [{ type: 'Product', id }],
		}),
		createProduct: builder.mutation({
			query: (body) => ({
				url: '/products',
				method: 'POST',
				body,
			}),
			invalidatesTags: [{ type: 'Product', id: 'LIST' }],
		}),
		updateProduct: builder.mutation({
			query: ({ id, ...patch }) => ({
				url: `/products/${id}`,
				method: 'PUT',
				body: patch,
			}),
			invalidatesTags: (result, error, arg) => [
				{ type: 'Product', id: arg.id },
				{ type: 'Product', id: 'LIST' },
			],
		}),
		deleteProduct: builder.mutation({
			query: (id) => ({
				url: `/products/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (result, error, id) => [
				{ type: 'Product', id },
				{ type: 'Product', id: 'LIST' },
			],
		}),
		createOrder: builder.mutation({
			query: (body) => ({
				url: '/orders',
				method: 'POST',
				body,
			}),
			invalidatesTags: [{ type: 'Order', id: 'LIST' }],
		}),
		getOrders: builder.query({
			query: (params) => {
				const email = params?.email ? String(params.email).trim() : ''
				return email ? `/orders?email=${encodeURIComponent(email)}` : '/orders'
			},
			providesTags: (result) =>
				result
					? [
						...result.map((o) => ({ type: 'Order', id: o._id || o.id })),
						{ type: 'Order', id: 'LIST' },
					]
					: [{ type: 'Order', id: 'LIST' }],
		}),
		uploadImage: builder.mutation({
			query: (formData) => ({
				url: '/upload',
				method: 'POST',
				body: formData,
			}),
		}),
		sendContactMessage: builder.mutation({
			query: (body) => ({
				url: '/contact',
				method: 'POST',
				body,
			}),
		}),
	}),
})

export const {
	useRegisterUserMutation,
	useLoginUserMutation,
	useGetProductsQuery,
	useGetProductQuery,
	useCreateProductMutation,
	useUpdateProductMutation,
	useDeleteProductMutation,
	useCreateOrderMutation,
	useGetOrdersQuery,
	useUploadImageMutation,
	useSendContactMessageMutation,
} = apiSlice
