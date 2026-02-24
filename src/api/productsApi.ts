import type { Product, ProductDraft } from '../types/product';

type ApiErrorResponse = {
    error?: string;
};

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function getApiBaseUrl(): string {
    if (!API_BASE_URL) {
        throw new Error('REACT_APP_API_BASE_URL is not defined');
    }

    return API_BASE_URL;
}

function buildUrl(path: string): string {
    return `${getApiBaseUrl()}${path}`;
}

function getErrorMessage(data: unknown, status: number): string {
    if (
        data &&
        typeof data === 'object' &&
        'error' in data &&
        typeof (data as ApiErrorResponse).error === 'string'
    ) {
        return (data as ApiErrorResponse).error as string;
    }

    return `Request failed with status ${status}`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const headers = new Headers(init?.headers);

    if (init?.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(buildUrl(path), {
        ...init,
        headers,
    });

    const hasJsonBody =
        response.headers.get('content-type')?.includes('application/json') ??
        false;
    const data = hasJsonBody ? ((await response.json()) as unknown) : null;

    if (!response.ok) {
        throw new Error(getErrorMessage(data, response.status));
    }

    return data as T;
}

export async function getProducts(): Promise<Product[]> {
    const data = await request<{ items: Product[] }>('/api/items');
    return data.items;
}

export async function getProductById(id: number): Promise<Product> {
    const data = await request<{ item: Product }>(`/api/items/${id}`);
    return data.item;
}

export async function createProduct(payload: ProductDraft): Promise<Product> {
    const data = await request<{ item: Product }>('/api/items', {
        method: 'POST',
        body: JSON.stringify(payload),
    });

    return data.item;
}

export async function updateProduct(
    id: number,
    payload: Partial<ProductDraft>
): Promise<Product> {
    const data = await request<{ item: Product }>(`/api/items/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
    });

    return data.item;
}

export async function deleteProduct(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/api/items/${id}`, {
        method: 'DELETE',
    });
}
