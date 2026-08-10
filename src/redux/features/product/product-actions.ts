import {
    CREATE_PRODUCT_ERROR,
    CREATE_PRODUCT_START, CREATE_PRODUCT_SUCCESS, DELETE_PRODUCT_ERROR, DELETE_PRODUCT_START, DELETE_PRODUCT_SUCCESS,
    FETCH_PRODUCTS_ERROR,
    FETCH_PRODUCTS_START,
    FETCH_PRODUCTS_SUCCESS,
    type Product, UPDATE_PRODUCT_ERROR, UPDATE_PRODUCT_START, UPDATE_PRODUCT_SUCCESS
} from "./product-types.ts";
import type {Dispatch} from "redux";
import {create, fetchAll, remove, update} from "../../../api/productApi.ts";

/* ------------------------------------------------------------------ */
/*   Helper “action creator” functions – they just return plain objects */
/* ------------------------------------------------------------------ */

const fetchStart = () => ({type:FETCH_PRODUCTS_START});
const fetchSuccess = (items:Product[]) =>({
    type:FETCH_PRODUCTS_SUCCESS,
    payload: items
})
const fetchError =(msg:string) => ({
    type:FETCH_PRODUCTS_ERROR,
    payload:msg
})

const createStart = () => ({ type: CREATE_PRODUCT_START });
const createSuccess = (item: Product) => ({
    type: CREATE_PRODUCT_SUCCESS,
    payload: item,
});
const createError = (msg: string) => ({
    type: CREATE_PRODUCT_ERROR,
    payload: msg,
});

const updateStart = () => ({ type: UPDATE_PRODUCT_START });
const updateSuccess = (item: Product) => ({
    type: UPDATE_PRODUCT_SUCCESS,
    payload: item,
});
const updateError = (msg: string) => ({
    type: UPDATE_PRODUCT_ERROR,
    payload: msg,
});

const deleteStart = () => ({ type: DELETE_PRODUCT_START });
const deleteSuccess = (id: number) => ({
    type: DELETE_PRODUCT_SUCCESS,
    payload: id,
});
const deleteError = (msg: string) => ({
    type: DELETE_PRODUCT_ERROR,
    payload: msg,
});

/* ------------------------------------------------------------------ */
/*   Thunk implementations                                            */
/* ------------------------------------------------------------------ */

 export const fetchProducts =() => async (
     dispatch: Dispatch
 ) =>{
     dispatch(fetchStart());
     try{
         const {data} = await fetchAll();
         dispatch(fetchSuccess(data));
     }catch (e : unknown) {
        const message = e instanceof Error ? e.message : String(e);
         dispatch(fetchError(message ?? "Failed to fetch products"))
     }
 };

 export const addProduct= (product: Omit<Product,'id'>) => async(
     dispatch: Dispatch
 )=> {
     dispatch(createStart())
     try{
         const {data} = await create(product);
         dispatch(createSuccess(data));
     }catch (e : unknown) {
         const message = e instanceof Error ? e.message : String(e);
         dispatch(createError(message ?? "Failed to create product"));
     }
 }

export const editProduct = (id: number, updates: Partial<Product>) => async (
    dispatch: Dispatch,
) => {
    dispatch(updateStart());
    try {
        const { data } = await update(id, updates);
        dispatch(updateSuccess(data));
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : String(e);
        dispatch(updateError(message ?? "Failed to update product"));
    }
};

export const deleteProduct = (id: number) => async (dispatch: Dispatch) => {
    dispatch(deleteStart());
    try {
        await remove(id);
        dispatch(deleteSuccess(id));
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : String(e);
        dispatch(deleteError(message ?? "Failed to delete product"));
    }
};