import React, { useEffect, useState } from 'react';
import type { ProductDraft } from '../../types/product';
import styles from './styles/ProductForm.module.css';

type ProductFormProps = {
    mode: 'create' | 'edit';
    initialValues?: ProductDraft;
    isSubmitting: boolean;
    onCancel: () => void;
    onSubmit: (values: ProductDraft) => Promise<void>;
};

function ProductForm({
    mode,
    initialValues,
    isSubmitting,
    onCancel,
    onSubmit,
}: ProductFormProps) {
    const [name, setName] = useState(initialValues?.name ?? '');
    const [price, setPrice] = useState(
        initialValues ? String(initialValues.price) : ''
    );
    const [description, setDescription] = useState(
        initialValues?.description ?? ''
    );
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        setName(initialValues?.name ?? '');
        setPrice(initialValues ? String(initialValues.price) : '');
        setDescription(initialValues?.description ?? '');
        setErrorMessage(null);
    }, [initialValues, mode]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const parsedPrice = Number(price);

        if (!trimmedName) {
            setErrorMessage('Name is required.');
            return;
        }

        if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
            setErrorMessage('Price must be a non-negative number.');
            return;
        }

        setErrorMessage(null);

        await onSubmit({
            name: trimmedName,
            price: parsedPrice,
            description: description.trim(),
        });
    };

    return (
        <div className={styles.backdrop} role="dialog" aria-modal="true">
            <form className={styles.form} onSubmit={handleSubmit}>
                <button
                    type="button"
                    className={styles.closeButton}
                    onClick={onCancel}
                    disabled={isSubmitting}
                    aria-label="Cancel"
                    title="Cancel"
                >
                    <svg
                        className={styles.icon}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            fill="currentColor"
                            d="M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.4 4.29 19.7 2.88 18.29 9.17 12 2.88 5.71 4.29 4.29l6.3 6.3 6.29-6.3z"
                        />
                    </svg>
                    <span className={styles.srOnly}>Cancel</span>
                </button>

                <h2 className={styles.title}>
                    {mode === 'create' ? 'Add Product' : 'Edit Product'}
                </h2>

                {errorMessage && <p className={styles.error}>{errorMessage}</p>}

                <label className={styles.label} htmlFor="name-input">
                    Name
                </label>
                <input
                    id="name-input"
                    className={styles.input}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={isSubmitting}
                    placeholder="Tomatoes"
                />

                <label className={styles.label} htmlFor="price-input">
                    Price
                </label>
                <input
                    id="price-input"
                    className={styles.input}
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    disabled={isSubmitting}
                    inputMode="decimal"
                    placeholder="5"
                />

                <label className={styles.label} htmlFor="description-input">
                    Description
                </label>
                <textarea
                    id="description-input"
                    className={styles.textarea}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    disabled={isSubmitting}
                    rows={5}
                    placeholder="Product description"
                />

                <div className={styles.actions}>
                    <button
                        type="submit"
                        className={styles.saveIconButton}
                        disabled={isSubmitting}
                        aria-label={isSubmitting ? 'Saving' : 'Save product'}
                        title={isSubmitting ? 'Saving' : 'Save product'}
                    >
                        <svg
                            className={styles.icon}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                fill="currentColor"
                                d="m2 21 20-9L2 3v7l14 2-14 2z"
                            />
                        </svg>
                        <span className={styles.srOnly}>
                            {isSubmitting ? 'Saving' : 'Save'}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;
