import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
    name: 'products',
    initialState: [],
    reducers: {
        addProduct: (state, action) => {
            const product = action.payload;
            const existingProductIndex = state.findIndex(p => p.id === product.id);
            if (existingProductIndex >= 0) {
                // Update existing product
                state[existingProductIndex] = product;
            } else {
                // Add new product
                state.push(product);
            }
        },
        removeProduct: (state, action) => {
            const productId = action.payload;
            return state.filter(product => product.id !== productId);
        },
        updateProduct: (state, action) => {
            const { id, updates } = action.payload;
            const existingProductIndex = state.findIndex(p => p.id === id);
            if (existingProductIndex >= 0) {
                state[existingProductIndex] = { ...state[existingProductIndex], ...updates };
            }
        }
    }
});

export const { addProduct, removeProduct, updateProduct } = productSlice.actions;
export default productSlice.reducer;