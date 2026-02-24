import { useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
    createProduct,
    deleteProduct as deleteProductRequest,
    getProductById,
    getProducts,
    updateProduct as updateProductRequest,
} from '../../api/productsApi';
import { useAppDispatch } from '../../store/hooks';
import {
    addProduct,
    deleteProduct,
    setProducts,
    updateProduct,
} from '../../store/productsSlice';
import type { ProductDraft } from '../../types/product';

export const PRODUCTS_QUERY_KEY = ['products'] as const;

type UpdateProductVariables = {
    id: number;
    payload: Partial<ProductDraft>;
};

export function useLoadProductsQuery() {
    const dispatch = useAppDispatch();
    const query = useQuery({
        queryKey: PRODUCTS_QUERY_KEY,
        queryFn: getProducts,
    });

    useEffect(() => {
        if (query.data) {
            dispatch(setProducts(query.data));
        }
    }, [dispatch, query.data]);

    return query;
}

export function useLoadProductByIdQuery(id: number | null) {
    const dispatch = useAppDispatch();
    const query = useQuery({
        queryKey: ['product', id],
        queryFn: () => getProductById(id as number),
        enabled: typeof id === 'number',
    });

    useEffect(() => {
        if (query.data) {
            dispatch(updateProduct(query.data));
        }
    }, [dispatch, query.data]);

    return query;
}

export function useCreateProductMutation() {
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: createProduct,
        onSuccess: (product) => {
            dispatch(addProduct(product));
        },
    });
}

export function useUpdateProductMutation() {
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: ({ id, payload }: UpdateProductVariables) =>
            updateProductRequest(id, payload),
        onSuccess: (product) => {
            dispatch(updateProduct(product));
        },
    });
}

export function useDeleteProductMutation() {
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (id: number) => deleteProductRequest(id),
        onSuccess: (_, id) => {
            dispatch(deleteProduct(id));
        },
    });
}
