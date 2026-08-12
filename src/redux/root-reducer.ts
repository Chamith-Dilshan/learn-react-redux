import {combineReducers} from "redux";
import pizzaReducer from "./features/pizza/pizza-reducers.ts";
import burgerReducer from "./features/burger/burger-reducers.ts";
import {productReducer} from "./features/product/product-reducers.ts";

const rootReducer = combineReducers({
    pizza: pizzaReducer,
    burger: burgerReducer,
    product: productReducer
})

export default rootReducer