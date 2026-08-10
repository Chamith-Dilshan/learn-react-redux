export interface Product {
    id: number;
    title:string;
    price: number;
    description: string;
    category:string;
    image:string;
}

/* ------------------------------------------------------------------ */
/*   UI state for the CRUD flow                                       */
/* ------------------------------------------------------------------ */
export interface ProductState {
    items: Product[];
    loading: boolean;      // true while any async request is in flight
    error: string | null;  // error message from the last failed request
    success: string | null; // optional success toast/message
}

/* ------------------------------------------------------------------ */
/*   Action‑type constants                                             */
/* ------------------------------------------------------------------ */
export const FETCH_PRODUCTS_START   = 'products/fetch/start';
export const FETCH_PRODUCTS_SUCCESS = 'products/fetch/success';
export const FETCH_PRODUCTS_ERROR   = 'products/fetch/error';

export const CREATE_PRODUCT_START   = 'products/create/start';
export const CREATE_PRODUCT_SUCCESS = 'products/create/success';
export const CREATE_PRODUCT_ERROR   = 'products/create/error';

export const UPDATE_PRODUCT_START   = 'products/update/start';
export const UPDATE_PRODUCT_SUCCESS = 'products/update/success';
export const UPDATE_PRODUCT_ERROR   = 'products/update/error';

export const DELETE_PRODUCT_START   = 'products/delete/start';
export const DELETE_PRODUCT_SUCCESS = 'products/delete/success';
export const DELETE_PRODUCT_ERROR   = 'products/delete/error';


export type ProductAction =
    | { type: typeof FETCH_PRODUCTS_START }
    | { type: typeof FETCH_PRODUCTS_SUCCESS; payload: Product[] }
    | { type: typeof FETCH_PRODUCTS_ERROR; payload: string }
    | { type: typeof CREATE_PRODUCT_START }
    | { type: typeof CREATE_PRODUCT_SUCCESS; payload: Product }
    | { type: typeof CREATE_PRODUCT_ERROR; payload: string }
    | { type: typeof UPDATE_PRODUCT_START }
    | { type: typeof UPDATE_PRODUCT_SUCCESS; payload: Product }
    | { type: typeof UPDATE_PRODUCT_ERROR; payload: string }
    | { type: typeof DELETE_PRODUCT_START }
    | { type: typeof DELETE_PRODUCT_SUCCESS; payload: number }
    | { type: typeof DELETE_PRODUCT_ERROR; payload: string };
