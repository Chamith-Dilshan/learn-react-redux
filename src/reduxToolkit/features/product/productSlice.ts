import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {create, fetchAll, remove, update} from "../../../api/productApi.ts";

/* ----------  Types --------------------------------------------------- */
export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

/* ----------  Slice state -------------------------------------------- */
interface ProductState {
    items: Product[];
    loading: boolean;
    error: string | null;
    success: string | null;
}

const initialState: ProductState = {
    items: [],
    loading: false,
    error: null,
    success: null,
};
/* ----------  Async thunk -------------------------------------------- */
const fetchProducts = createAsyncThunk<Product[], void, { rejectValue: string }>(
    "product/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            // fetchAll already returns the array of products
            const response = await fetchAll();
            // Extract the data from the Axios response
            return response.data;
        } catch (e) {
            // Provide a friendly error string for the rejected action
            const msg = e instanceof Error ? e.message : "Failed to fetch products";
            return rejectWithValue(msg);
        }
    }
);

const createProduct = createAsyncThunk<
    Product,
    Omit<Product, 'id'>,
    { rejectValue: string }
>(
    "product/createProduct",
    async (productData, { rejectWithValue }) => {
        try {
            const response = await create(productData);
            return response.data;
        } catch (e) {
            const msg = e instanceof Error ? e.message : "Failed to create product";
            return rejectWithValue(msg);
        }
    }
);

const updateProduct = createAsyncThunk<
    Product,
    { id: number; data: Partial<Product> },
    { rejectValue: string }
>(
    "product/updateProduct",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await update(id, data);
            return response.data;
        } catch (e) {
            const msg = e instanceof Error ? e.message : "Failed to update product";
            return rejectWithValue(msg);
        }
    }
);

const deleteProduct = createAsyncThunk<
    number,
    number,
    { rejectValue: string }
>(
    "product/deleteProduct",
    async (id, { rejectWithValue }) => {
        try {
            await remove(id);
            return id; // Return the ID for removal from state
        } catch (e) {
            const msg = e instanceof Error ? e.message : "Failed to delete product";
            return rejectWithValue(msg);
        }
    }
);



const productSlice = createSlice({
    name: "product",
    initialState,
    reducers:{
        /** optional local reducer examples */
        clearError(state) {
            state.error = null;
        },
        clearSuccess(state) {
            state.success = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch products
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
                state.loading = false;
                state.items = action.payload;
                state.success = "Product fetch operation successful!";
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                // `action.payload` holds our custom reject value if we used rejectWithValue
                state.error = (action.payload as string) ?? action.error.message ?? "Unknown error";
            })

            // Create product
            .addCase(createProduct.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
            .addCase(createProduct.fulfilled, (state, action: PayloadAction<Product>) => {
                state.loading = false;
                state.items.push(action.payload);
                state.success = "Product created successfully!";
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) ?? "Failed to create product";
            })

            // Update product
            .addCase(updateProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProduct.fulfilled, (state, action: PayloadAction<Product>) => {
                state.loading = false;
                const index = state.items.findIndex(p => p.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
                state.success = "Product updated successfully!";
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) ?? "Failed to update product";
            })

            // Delete product
            .addCase(deleteProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteProduct.fulfilled, (state, action: PayloadAction<number>) => {
                state.loading = false;
                state.items = state.items.filter(p => p.id !== action.payload);
                state.success = "Product deleted successfully!";
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) ?? "Failed to delete product";
            });
    },
})

/* ----------  Exports ------------------------------------------------- */
// default export – the reducer to be plugged into the store
export default productSlice.reducer;

// named exports – actions generated by the slice (if you need them)
export const { clearError, clearSuccess } = productSlice.actions;

export {fetchProducts,createProduct,updateProduct,deleteProduct}