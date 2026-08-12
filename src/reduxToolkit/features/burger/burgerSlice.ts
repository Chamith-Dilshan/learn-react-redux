import {createSlice} from "@reduxjs/toolkit";
import {pizza_order} from "../pizza/pizzaSlice.ts";

/**
 * @module burgerSlice
 *
 * @description
 * This slice demonstrates how Redux Toolkit (RTK) handles actions differently
 * from the classic Redux library and explains when to use **`extraReducers`**.
 *
 * ### Background – classic Redux
 * In plain Redux every reducer receives **every** dispatched action.
 * Inside the reducer you typically write a `switch (action.type)` (or an
 * `if`/`else` chain) and **ignore** actions whose type you don’t recognise.
 *
 * ```js
 * function rootReducer(state = initialState, action) {
 *   switch (action.type) {
 *     case 'counter/increment':   // handled here
 *       return { ...state, count: state.count + 1 };
 *     default:                    // all other actions are ignored
 *       return state;
 *   }
 * }
 * ```
 *
 * ### What RTK does by default
 * When you create a slice with `createSlice`, RTK automatically generates
 * *action creators* and *case reducers* that are **scoped to that slice**.
 * The generated reducer will **only handle the actions that belong to the
 * slice**; any other action types are ignored internally without you having
 * to write a `default` case.
 *
 * ```js
 * const counterSlice = createSlice({
 *   name: 'counter',
 *   initialState: { value: 0 },
 *   reducers: {
 *     increment: (state) => { state.value += 1; }   // ← handled automatically
 *   }
 * });
 *
 * // `counterSlice.reducer` only reacts to the `counter/increment` action.
 * ```
 *
 * ### When you *do* need a reducer to react to an **external** action
 * Occasionally a piece of state must respond to actions that are defined in a
 * **different slice** or even in a completely separate module (e.g., a thunk
 * action, an external library action, or a custom action creator).
 *
 * RTK provides two ways to handle such cross‑slice actions:
 *
 * 1. **`extraReducers` as an object** – map external action types (or action
 *    creators) to case‑reducer functions.
 *
 * 2. **`extraReducers` as a callback with a builder** – a type‑safe, chained
 *    API that lets you call `.addCase(externalAction, reducerFn)`.
 *
 * Both approaches add *additional* case reducers to the slice’s reducer
 * without polluting the slice’s own `reducers` field (which is reserved for
 * actions that belong to the slice itself).
 *
 * ```js
 * // actions from another slice
 * import { logout } from '../auth/authSlice';
 *
 * const burgerSlice = createSlice({
 *   name: 'burger',
 *   initialState,
 *
 *   // Regular slice‑local reducers
 *   reducers: {
 *     burger\_order: (state) => { state.burgerBase--; }
 *   },
 *
 *   // React to actions that originate outside this slice
 *   extraReducers: (builder) => {
 *     // When the user logs out, reset the burger state
 *     builder.addCase(logout, (state) => {
 *       state.burgerBase = 0;
 *     });
 *
 *     // You can also handle plain action type strings
 *     builder.addCase('resetAll', (state) => {
 *       state.burgerBase = 1000;
 *     });
 *   }
 * });
 * ```
 *
 * ### Quick checklist
 *
 * - **Use `reducers`** for actions *generated* by the slice (`burgerSlice.actions`).
 * - **Use `extraReducers`** when you need to react to:
 *   - Actions from other slices (`otherSlice.actions.someAction`).
 *   - Thunk actions (`myAsyncThunk.fulfilled`, `.rejected`, …).
 *   - External library actions (e.g., `routerActions.navigate`).
 *   - Plain string‑based action types not owned by this slice.
 *
 * By separating the two concerns you keep the slice’s API clean, benefit
 * from automatic action‑type namespacing, and retain full type‑safety with the
 * builder form of `extraReducers`.
 */

const initialState = {
    burgerBase:300
}

const burgerSlice = createSlice({
    name: "burger",
    initialState,
    reducers:{
        burger_order:(state) => {
            state.burgerBase--
        }
    },
    // by default, when using RTK, unlike redux lib when an action call all the
    //reducers receive the action, and based on the action type, others will ignore. but
    // this does not happen by default in RTK. so if you want to action to receive other than
    // it belong slice, you have to use extra reducers.

    // Now when I dispatch pizza_order action, it will also reduce the burgerBase
    extraReducers:(builder) => {
        builder.addCase(pizza_order, (state) => {
            state.burgerBase--
        })
    }
})

// Default export for the reducer.
export default burgerSlice.reducer
// Named export for the actions
export const {burger_order} = burgerSlice.actions;