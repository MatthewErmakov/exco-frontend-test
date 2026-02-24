import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectProductById } from '../../store/productsSlice';
import { useLoadProductByIdQuery } from './useShoppingListQueries';
import styles from './styles/ProductDetails.module.css';

function getErrorMessage(error: unknown): string {
    if (error instanceof Error && error.message) {
        return error.message;
    }

    return 'Something went wrong. Please try again.';
}

function ProductDetails() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const productId = Number(id);
    const isValidId = Number.isInteger(productId) && productId > 0;

    const productFromStore = useAppSelector((state) => {
        if (!isValidId) {
            return undefined;
        }

        return selectProductById(state, productId);
    });

    const productQuery = useLoadProductByIdQuery(isValidId ? productId : null);
    const product = productFromStore ?? productQuery.data;

    return (
        <section className={styles.card}>
            <button
                className={styles.backButton}
                onClick={() => navigate('/')}
                aria-label="Back"
                title="Back"
            >
                <svg
                    className={styles.backIcon}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        fill="currentColor"
                        d="M20 11H7.83l5.58-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
                    />
                </svg>
                <span className={styles.srOnly}>Back</span>
            </button>

            {!isValidId ? (
                <p className={styles.errorText}>Invalid product id.</p>
            ) : productQuery.isPending && !product ? (
                <p className={styles.infoText}>Loading product...</p>
            ) : productQuery.isError && !product ? (
                <>
                    <p className={styles.errorText}>
                        {getErrorMessage(productQuery.error)}
                    </p>
                    <button
                        className={styles.retryButton}
                        onClick={() => productQuery.refetch()}
                        aria-label="Retry loading product"
                        title="Retry loading product"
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
            ) : product ? (
                <>
                    <h2 className={styles.title}>{product.name}</h2>
                    <p className={styles.description}>{product.description}</p>
                </>
            ) : (
                <p className={styles.errorText}>Product not found.</p>
            )}
        </section>
    );
}

export default ProductDetails;
