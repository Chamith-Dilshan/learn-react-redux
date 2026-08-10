import {
    CREATE_PRODUCT_ERROR, CREATE_PRODUCT_START, CREATE_PRODUCT_SUCCESS,
    DELETE_PRODUCT_ERROR, DELETE_PRODUCT_START, DELETE_PRODUCT_SUCCESS,
    FETCH_PRODUCTS_ERROR,
    FETCH_PRODUCTS_START,
    FETCH_PRODUCTS_SUCCESS,
    type ProductAction,
    type ProductState, UPDATE_PRODUCT_ERROR, UPDATE_PRODUCT_START, UPDATE_PRODUCT_SUCCESS
} from "./product-types.ts";
import type {Action} from "redux";

const initialProductState: ProductState = {
    items: [],
    loading: false,
    error: null,
    success: null,
}

export const productReducer = (
    state= initialProductState,
    action: ProductAction | Action
) : ProductState => {
    switch (action.type){
        /* --------------------------------------------------------------- */
        /*   FETCH                                                       */
        /* --------------------------------------------------------------- */
        case FETCH_PRODUCTS_START:
            return { ...state, loading: true, error: null, success: null };
        case FETCH_PRODUCTS_SUCCESS:{
            const { payload } = action as Extract<ProductAction, { type: typeof FETCH_PRODUCTS_SUCCESS }>;
            return {
                ...state,
                loading: false,
                items: payload,
                success: 'Products loaded',
            };
        }
        case FETCH_PRODUCTS_ERROR:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof FETCH_PRODUCTS_ERROR }>;
                return { ...state, loading: false, error: payload };
            }
        /* --------------------------------------------------------------- */
        /*   CREATE                                                       */
        /* --------------------------------------------------------------- */
        case CREATE_PRODUCT_START:
            return { ...state, loading: true, error: null, success: null };
        case CREATE_PRODUCT_SUCCESS:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof CREATE_PRODUCT_SUCCESS }>;
                return {
                ...state,
                loading: false,
                items: [payload, ...state.items],
                success: 'Product created',
            };
            }
        case CREATE_PRODUCT_ERROR:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof CREATE_PRODUCT_ERROR }>;
                return { ...state, loading: false, error: payload };
            }

        /* --------------------------------------------------------------- */
        /*   UPDATE                                                       */
        /* --------------------------------------------------------------- */
        case UPDATE_PRODUCT_START:
            return { ...state, loading: true, error: null, success: null };
        case UPDATE_PRODUCT_SUCCESS:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof UPDATE_PRODUCT_SUCCESS }>;
                return {
                    ...state,
                    loading: false,
                    items: state.items.map((p) => p.id === payload.id ? payload : p),
                    success: 'Product updated',
                };
            }
        case UPDATE_PRODUCT_ERROR:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof UPDATE_PRODUCT_ERROR }>;
                return { ...state, loading: false, error: payload };
            }

        /* --------------------------------------------------------------- */
        /*   DELETE                                                       */
        /* --------------------------------------------------------------- */
        case DELETE_PRODUCT_START:
            return { ...state, loading: true, error: null, success: null };
        case DELETE_PRODUCT_SUCCESS:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof DELETE_PRODUCT_SUCCESS }>;
                return {
                ...state,
                loading: false,
                items: state.items.filter((p) => p.id !== payload),
                success: 'Product deleted',
            };
            }
        case DELETE_PRODUCT_ERROR:
            {
                const { payload } = action as Extract<ProductAction, { type: typeof DELETE_PRODUCT_ERROR }>;
                return { ...state, loading: false, error: payload };
            }

        default:
            return state;
    }
}