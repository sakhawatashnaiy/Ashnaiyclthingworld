import { createSelector, createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: [],
}

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart(state, action) {
			const payload = action.payload
			if (!payload?.productId) return

			const existing = state.items.find((i) => i.productId === payload.productId)
			if (existing) {
				existing.quantity += 1
				return
			}

			state.items.push({
				productId: payload.productId,
				title: payload.title,
				price: payload.price,
				image: payload.image,
				quantity: 1,
			})
		},

		incrementQty(state, action) {
			const productId = action.payload
			const item = state.items.find((i) => i.productId === productId)
			if (!item) return
			item.quantity += 1
		},

		decrementQty(state, action) {
			const productId = action.payload
			const item = state.items.find((i) => i.productId === productId)
			if (!item) return

			if (item.quantity <= 1) {
				state.items = state.items.filter((i) => i.productId !== productId)
				return
			}

			item.quantity -= 1
		},

		removeFromCart(state, action) {
			const productId = action.payload
			state.items = state.items.filter((i) => i.productId !== productId)
		},

		clearCart(state) {
			state.items = []
		},
	},
})

export const { addToCart, incrementQty, decrementQty, removeFromCart, clearCart } =
	cartSlice.actions

export const selectCartItems = (state) => state.cart?.items ?? []

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
	items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0),
)

export const selectCartCount = createSelector([selectCartItems], (items) =>
	items.reduce((sum, item) => sum + (item.quantity || 0), 0),
)

export default cartSlice.reducer
