import type { Product } from './product';

export type OrderProduct = {
    product: Product;
    estimatedDeliveryTimeMs: number;
    quantity: number;
};

export type Order = {
    id: string;
    orderTimeMs: number;
    totalCostCents: number;
    products: OrderProduct[];
};