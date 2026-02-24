import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types/product';
import type { RootState } from './store';

type ProductsState = {
    entities: Record<number, Product>;
    list: {
        itemIds: number[];
    };
};

const initialState: ProductsState = {
    entities: {},
    list: {
        itemIds: [],
    },
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setProducts(state, action: PayloadAction<Product[]>) {
            const entities: Record<number, Product> = {};
            const itemIds: number[] = [];

            action.payload.forEach((product) => {
                entities[product.id] = product;
                itemIds.push(product.id);
            });

            state.entities = entities;
            state.list.itemIds = itemIds;
        },
        addProduct(state, action: PayloadAction<Product>) {
            const product = action.payload;
            state.entities[product.id] = product;

            if (!state.list.itemIds.includes(product.id)) {
                state.list.itemIds.push(product.id);
            }
        },
        updateProduct(state, action: PayloadAction<Product>) {
            const product = action.payload;
            state.entities[product.id] = product;

            if (!state.list.itemIds.includes(product.id)) {
                state.list.itemIds.push(product.id);
            }
        },
        deleteProduct(state, action: PayloadAction<number>) {
            const id = action.payload;
            delete state.entities[id];
            state.list.itemIds = state.list.itemIds.filter((itemId) => itemId !== id);
        },
        setDescription(
            state,
            action: PayloadAction<{ id: number; description: string }>
        ) {
            const { id, description } = action.payload;
            const product = state.entities[id];

            if (!product) {
                return;
            }

            product.description = description;
        },
    },
});

export const {
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setDescription,
} = productsSlice.actions;

export const selectProductsList = (state: RootState): Product[] => {
    return state.products.list.itemIds
        .map((id) => state.products.entities[id])
        .filter((product): product is Product => Boolean(product));
};

export const selectProductById = (
    state: RootState,
    id: number
): Product | undefined => {
    return state.products.entities[id];
};

export default productsSlice.reducer;
