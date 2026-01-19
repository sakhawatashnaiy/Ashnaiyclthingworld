import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	user: null,
	token: null,
}

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		loginSuccess(state, action) {
			if (action.payload?.user) {
				state.user = action.payload.user
				state.token = action.payload.token || null
				return
			}
			state.user = action.payload
		},
		logout(state) {
			state.user = null
			state.token = null
		},
	},
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
