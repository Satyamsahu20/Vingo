import { createSlice, isAction } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name : "cart",
    initialState : {
        items : [],
    },
    reducers : {
        addItem : (state, action) => {
            // Mutating the state here
            state.items.push(action.payload)
        },
        removeItem : (state) => {
            state.items.pop();
        },
        // originalState = {items : ["pizza"]}
        clearCart : (state) => {
            // RTK - Eihter mutate the existing state or return new state
            // state.items.length = 0 // originalState = []
            return {items : []} // this new Object will be replaced inside originalState = {items : []}
        }
    }
})

export const {addItem, removeItem, clearCart} = cartSlice.actions
export default cartSlice.reducer