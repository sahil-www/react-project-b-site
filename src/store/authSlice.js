import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loggedIn: false,
    userData: null
}

const authSlice = createSlice({
    name: "Auth Slice",
    initialState,
    reducers: {
        action1Login: (state, action) => {state.loggedIn = true; state.userData = action.payload.userData},
        reducer2Logout: (state) => {state.loggedIn = false}
    }
    
})

export const {action1Login, reducer2Logout} = authSlice.actions // imported by components/functions to dispatch actions to the store, kinda like setState() functions in React, but for Redux store state
export default authSlice.reducer;   // imported by store