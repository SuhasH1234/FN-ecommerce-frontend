import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { api } from "../../Config/Api";
import type { Product } from "../../types/productTypes";

interface RecentlyAddedState {
    men: Product[];
    women: Product[];
    furniture: Product[];
    loading: boolean;
    error: string | null;
}

const initialState: RecentlyAddedState = {
    men: [],
    women: [],
    furniture: [],
    loading: false,
    error: null,
};

// Fetch recently added products for each top-level category
export const fetchRecentlyAddedProducts = createAsyncThunk(
    "recentlyAdded/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const [menRes, womenRes, furnitureRes] = await Promise.all([
                api.get("/products", {
                    params: { category: "men", sort: "newest", pageNumber: 0 },
                }),
                api.get("/products", {
                    params: { category: "women", sort: "newest", pageNumber: 0 },
                }),
                api.get("/products", {
                    params: { category: "furniture", sort: "newest", pageNumber: 0 },
                }),
            ]);

            return {
                men: menRes.data?.content ?? menRes.data ?? [],
                women: womenRes.data?.content ?? womenRes.data ?? [],
                furniture: furnitureRes.data?.content ?? furnitureRes.data ?? [],
            };
        } catch (error: any) {
            console.error("fetchRecentlyAddedProducts error:", error);
            return rejectWithValue("Failed to fetch recently added products");
        }
    }
);

const recentlyAddedSlice = createSlice({
    name: "recentlyAdded",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecentlyAddedProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                fetchRecentlyAddedProducts.fulfilled,
                (
                    state,
                    action: PayloadAction<{ men: Product[]; women: Product[]; furniture: Product[] }>
                ) => {
                    state.loading = false;
                    state.men = action.payload.men;
                    state.women = action.payload.women;
                    state.furniture = action.payload.furniture;
                }
            )
            .addCase(fetchRecentlyAddedProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default recentlyAddedSlice.reducer;
