import {type BurgerAction, ORDER_BURGER} from "./burger-types.ts";
import type {Action} from "redux";
import {produce} from "immer";

export interface BurgerState{
    burgerBase: number
}

const initialState: BurgerState = {
    burgerBase: 200
}

const burgerReducer = (state:BurgerState = initialState,action:BurgerAction | Action) =>{
    switch (action.type){
        case ORDER_BURGER:{
            const { payload } = action as Extract<BurgerAction, { type: typeof ORDER_BURGER }>;
            // return{
            //     ...state,
            //     burgerBase: state.burgerBase - payload
            // }

            //Using immer lib to handel the state changes
            return produce(state,(draft) =>{
                draft.burgerBase = draft.burgerBase - payload
            })
        }
        default:
            return state
    }
}

export default burgerReducer