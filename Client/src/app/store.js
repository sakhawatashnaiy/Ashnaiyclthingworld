import { configureStore } from '@reduxjs/toolkit'
import { apiSlice } from './api/apiSlice.js'
import rootReducer from './rootReducer.js'

const STORAGE_KEY = 'acw_state_v1'

function loadState() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return undefined
		return JSON.parse(raw)
	} catch {
		return undefined
	}
}

function saveState(state) {
	try {
		const persist = {
			auth: state.auth,
			cart: state.cart,
		}
		localStorage.setItem(STORAGE_KEY, JSON.stringify(persist))
	} catch {
		// ignore write errors
	}
}

export const store = configureStore({
	reducer: rootReducer,
	preloadedState: loadState(),
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
})

store.subscribe(() => saveState(store.getState()))
