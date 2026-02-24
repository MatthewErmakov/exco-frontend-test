import React from 'react';
import type { Product } from '../../types/product';
import styles from './styles/ProductItem.module.css';

type ProductItemProps = {
    product: Product;
    index: number;
    isDeleting: boolean;
    isSubmitting: boolean;
    onSelect: (id: number) => void;
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
};

function ProductItem({
    product,
    index,
    isDeleting,
    isSubmitting,
    onSelect,
    onEdit,
    onDelete,
}: ProductItemProps) {
    return (
        <article className={styles.itemRow}>
            <div className={styles.itemMain}>
                <span className={styles.index}>{index + 1}</span>
                <button
                    className={styles.nameButton}
                    onClick={() => onSelect(product.id)}
                >
                    {product.name}
                </button>
            </div>
            <div className={styles.itemMeta}>
                <span className={styles.price}>{product.price} NIS</span>
                <div className={styles.rowActions}>
                    <button
                        className={`${styles.actionIconButton} ${styles.editActionButton}`}
                        onClick={() => onEdit(product.id)}
                        disabled={isDeleting || isSubmitting}
                        aria-label={`Edit ${product.name}`}
                        title={`Edit ${product.name}`}
                    >
                        <svg
                            className={styles.actionIcon}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="M3 17.25V21h3.75l11-11-3.75-3.75-11 11zm17.71-10.04a1.003 1.003 0 0 0 0-1.42L18.21 3.29a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 2-1.66z"
                            />
                        </svg>
                    </button>
                    <button
                        className={`${styles.actionIconButton} ${styles.deleteActionButton}`}
                        onClick={() => onDelete(product.id)}
                        disabled={isDeleting || isSubmitting}
                        aria-label={
                            isDeleting
                                ? `Deleting ${product.name}`
                                : `Delete ${product.name}`
                        }
                        title={
                            isDeleting
                                ? `Deleting ${product.name}`
                                : `Delete ${product.name}`
                        }
                    >
                        <svg
                            className={styles.actionIcon}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="M6 7h12v2H6V7zm2 3h8l-.72 9.07A2 2 0 0 1 13.29 21h-2.58a2 2 0 0 1-1.99-1.93L8 10zm3-6h2a1 1 0 0 1 1 1v1H10V5a1 1 0 0 1 1-1z"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductItem;
