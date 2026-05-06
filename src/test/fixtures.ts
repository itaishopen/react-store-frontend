import type { Product } from '../types/product';
import type { CartItem } from '../types/cart-item';
import type { DeliveryOption } from '../types/delivery-option';
import type { PaymentSummary } from '../types/payment-summary';
import type { Order } from '../types/order';

export const mockProduct: Product = {
    id: 1,
    image: '/images/products/test.jpg',
    name: 'Test Laptop',
    rating: { stars: 4.5, count: 230 },
    keyWords: 'laptop computer',
    priceCents: 89990,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
};

export const mockProduct2: Product = {
    id: 2,
    image: '/images/products/test2.jpg',
    name: 'Wireless Mouse',
    rating: { stars: 4, count: 88 },
    keyWords: 'mouse wireless',
    priceCents: 2999,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
};

export const mockDeliveryOption: DeliveryOption = {
    id: 'delivery-free',
    priceCents: 0,
    estimatedDeliveryTimeMs: 1_700_000_000_000,
};

export const mockDeliveryOptionPaid: DeliveryOption = {
    id: 'delivery-paid',
    priceCents: 599,
    estimatedDeliveryTimeMs: 1_699_000_000_000,
};

export const mockCartItem: CartItem = {
    productId: 'p1',
    quantity: 2,
    deliveryOptionId: 'delivery-free',
    product: mockProduct,
};

export const mockCartItem2: CartItem = {
    productId: 'p2',
    quantity: 1,
    deliveryOptionId: 'delivery-free',
    product: mockProduct2,
};

export const mockPaymentSummary: PaymentSummary = {
    totalItems: 3,
    productCostCents: 182979,
    shippingCostCents: 0,
    totalCostBeforeTaxCents: 182979,
    taxCents: 18297,
    totalCostCents: 201276,
};

export const mockOrder: Order = {
    id: 'order-abc-123',
    orderTimeMs: 1_700_000_000_000,
    totalCostCents: 201276,
    products: [
        {
            product: mockProduct,
            estimatedDeliveryTimeMs: 1_700_500_000_000,
            quantity: 2,
        },
    ],
};
