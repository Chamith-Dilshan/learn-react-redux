import type { Action } from "redux";
import {ORDER_PIZZA, type PizzaAction} from "./pizza-types.ts";

export interface PizzaState {
  pizzaBase: number;
}

const initialState: PizzaState ={
    pizzaBase:1000
}

const pizzaReducer=(state: PizzaState=initialState,action:PizzaAction | Action) : PizzaState=>{
    switch(action.type){
        case ORDER_PIZZA:
            return{
                ...state,
                pizzaBase: state.pizzaBase -1
            }
        default:
            return state
    }
}

export default pizzaReducer