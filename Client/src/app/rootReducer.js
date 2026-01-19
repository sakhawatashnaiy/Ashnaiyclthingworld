import { combineReducers } from '@reduxjs/toolkit'
import { apiSlice } from './api/apiSlice.js'
import authReducer from '../features/auth/authSlice.js'
import cartReducer from '../features/cart/cartSlice.js'

const rootReducer = combineReducers({
	[apiSlice.reducerPath]: apiSlice.reducer,
	auth: authReducer,
	cart: cartReducer,
})

export default rootReducer
