import {createStore} from "redux";
import pizzaReducer from "./features/pizza/pizza-reducers.ts";

export const store = createStore(pizzaReducer)