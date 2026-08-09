import {createStore} from "redux";
import pizzaReducer from "./features/pizza/pizza-reducers.ts";

export const store = createStore(pizzaReducer)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch