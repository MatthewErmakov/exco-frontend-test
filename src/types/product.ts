export type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
};

export type ProductDraft = Omit<Product, 'id'>;
