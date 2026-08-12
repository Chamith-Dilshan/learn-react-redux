import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pizzaBase:2000
}

const pizzaSlice = createSlice({
    name: "pizza",
    initialState,
    reducers:{
        pizza_order: (state) => {
            state.pizzaBase--
        },
        pizza_order_many:(state,action) => {
            state.pizzaBase -= action.payload
        }
    }
})

// Default export for the reducer.
export default pizzaSlice.reducer
// Named export for the actions
export const { pizza_order,pizza_order_many } = pizzaSlice.actions;