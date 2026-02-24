import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectProductsList } from '../../store/productsSlice';
import type { Product, ProductDraft } from '../../types/product';
import ProductForm from './ProductForm';
import ProductItem from './ProductItem';
import {
    useCreateProductMutation,
    useDeleteProductMutation,
    useLoadProductsQuery,
    useUpdateProductMutation,
} from './useShoppingListQueries';
import styles from './styles/ShoppingList.module.css';

type FormState =
    | {
          mode: 'create';
      }
    | {
          mode: 'edit';
          productId: number;
      };

function getErrorMessage(error: unknown): string {
    if (error instanceof Error && error.message) {
        return error.message;
    }

    return 'Something went wrong. Please try again.';
}

function ShoppingList() {
    const [formState, setFormState] = useState<FormState | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const navigate = useNavigate();

    const products = useAppSelector(selectProductsList);

    const loadProductsQuery = useLoadProductsQuery();
    const createProductMutation = useCreateProductMutation();
    const updateProductMutation = useUpdateProductMutation();
    const deleteProductMutation = useDeleteProductMutation();

    const totalPrice = useMemo(() => {
        return products.reduce((total, product) => total + product.price, 0);
    }, [products]);

    const editingProduct: Product | undefined =
        formState?.mode === 'edit'
            ? products.find((product) => product.id === formState.productId)
            : undefined;

    const isSubmitting =
        createProductMutation.isPending || updateProductMutation.isPending;

    const openCreateForm = () => {
        setActionError(null);
        setFormState({ mode: 'create' });
    };

    const openEditForm = (id: number) => {
        setActionError(null);
        setFormState({ mode: 'edit', productId: id });
    };

    const closeForm = () => {
        setFormState(null);
    };

    const handleSubmit = async (values: ProductDraft) => {
        setActionError(null);

        try {
            if (formState?.mode === 'edit') {
                await updateProductMutation.mutateAsync({
                    id: formState.productId,
                    payload: values,
                });
            } else {
                await createProductMutation.mutateAsync(values);
            }

            closeForm();
        } catch (error) {
            setActionError(getErrorMessage(error));
        }
    };

    const handleDelete = async (id: number) => {
        setActionError(null);

        try {
            await deleteProductMutation.mutateAsync(id);

            if (formState?.mode === 'edit' && formState.productId === id) {
                setFormState(null);
            }
        } catch (error) {
            setActionError(getErrorMessage(error));
        }
    };

    const renderItems = () => {
        if (products.length === 0) {
            return (
                <p className={styles.emptyState}>
                    No products yet. Add your first item.
                </p>
            );
        }

        return products.map((product, index) => {
            const isDeletingCurrentProduct =
                deleteProductMutation.isPending &&
                deleteProductMutation.variables === product.id;

            return (
                <ProductItem
                    key={product.id}
                    product={product}
                    index={index}
                    isDeleting={isDeletingCurrentProduct}
                    isSubmitting={isSubmitting}
                    onSelect={(productId) => navigate(`/product/${productId}`)}
                    onEdit={openEditForm}
                    onDelete={handleDelete}
                />
            );
        });
    };

    const isInitialLoading =
        loadProductsQuery.isPending && products.length === 0;
    const isInitialError = loadProductsQuery.isError && products.length === 0;

    return (
        <section className={styles.card}>
            <h1 className={styles.title}>Shopping List</h1>

            {isInitialLoading ? (
                <p className={styles.infoText}>Loading products...</p>
            ) : isInitialError ? (
                <>
                    <p className={styles.errorText}>
                        {getErrorMessage(loadProductsQuery.error)}
                    </p>
                    <button
                        className={styles.primaryButton}
                        onClick={() => loadProductsQuery.refetch()}
                        aria-label="Retry loading products"
                        title="Retry loading products"
                    >
                        <svg
                            className={styles.retryIcon}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="M12 5V2L7 6l5 4V7c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.82l1.46 1.46A7.94 7.94 0 0 0 20 13c0-4.42-3.58-8-8-8zm-6.3.18A7.94 7.94 0 0 0 4 13c0 4.42 3.58 8 8 8v3l5-4-5-4v3c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.82z"
                            />
                        </svg>
                        <span className={styles.srOnly}>Retry</span>
                    </button>
                </>
            ) : (
                <>
                    {actionError && (
                        <p className={styles.errorText}>{actionError}</p>
                    )}

                    <div className={styles.itemsList}>{renderItems()}</div>
                    <div className={styles.totalRow}>
                        <span className={styles.totalLabel}>Total</span>
                        <span className={styles.totalValue}>
                            {totalPrice} NIS
                        </span>
                    </div>

                    <button
                        className={styles.addButton}
                        onClick={openCreateForm}
                        disabled={
                            isSubmitting || deleteProductMutation.isPending
                        }
                        aria-label="Add Product"
                        title="Add Product"
                    >
                        <span className={styles.addIcon}>+</span>
                        <span>Add Product</span>
                    </button>
                </>
            )}

            {formState && (
                <ProductForm
                    mode={formState.mode}
                    initialValues={
                        formState.mode === 'edit' && editingProduct
                            ? {
                                  name: editingProduct.name,
                                  price: editingProduct.price,
                                  description: editingProduct.description,
                              }
                            : undefined
                    }
                    isSubmitting={isSubmitting}
                    onCancel={closeForm}
                    onSubmit={handleSubmit}
                />
            )}
        </section>
    );
}

export default ShoppingList;
