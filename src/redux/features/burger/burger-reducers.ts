import {type BurgerAction, ORDER_BURGER, type OrderBurgerAction} from "./burger-types.ts";
import type {Action} from "redux";

export interface BurgerState{
    burgerBase: number
}

const initialState: BurgerState = {
    burgerBase: 200
}

const burgerReducer = (state:BurgerState = initialState,action:BurgerAction | Action) =>{
    const a = action as OrderBurgerAction;
    switch (action.type){
        case ORDER_BURGER:
            return{
                ...state,
                burgerBase: state.burgerBase - a.payload
            }
        default:
            return state
    }
}

export default burgerReducer