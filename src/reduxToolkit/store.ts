import {configureStore} from "@reduxjs/toolkit";
import pizzaReducer from "../reduxToolkit/features/pizza/pizzaSlice";
import burgerReducer from "../reduxToolkit/features/burger/burgerSlice";
import {logger} from "../redux/logger.ts";
import productReducer from "../reduxToolkit/features/product/productSlice.ts";

const RTKStore = configureStore({
    reducer: {
        pizza: pizzaReducer,
        burger: burgerReducer,
        product: productReducer
    },
    // Pull in the built‑in middleware (thunk, immutableStateInvariant, etc.)
    // and then add the logger at the end of the chain.
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware().concat(logger)
})

export default RTKStore;

export type RootState = ReturnType<typeof RTKStore.getState>
export type AppDispatch = typeof RTKStore.dispatch