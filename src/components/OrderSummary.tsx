import axios from 'axios';
import dayjs from 'dayjs';
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import type { CartItem } from '../types/cart-item';
import type { DeliveryOption } from '../types/delivery-option';
import { DeliveryOptions } from './DeliveryOptions';
import { moneyFormat } from '../utils/money.ts';
import './OrderSummary.css';

type OrderSummaryProps = {
    cart: CartItem[];
    deliveryOptions: DeliveryOption[];
    loadCart: () => Promise<void>;
};

type CartItemRowProps = {
    cartItem: CartItem;
    deliveryOptions: DeliveryOption[];
    loadCart: () => Promise<void>;
};

function CartItemRow({ cartItem, deliveryOptions, loadCart }: CartItemRowProps) {
    const [quantity, setQuantity] = useState(cartItem.quantity);

    const selectedDeliveryOption = deliveryOptions.find(
        (opt) => opt.id === cartItem.deliveryOptionId
    );

    const handleQuantityChange = (event: ChangeEvent<HTMLSelectElement>) => {
        setQuantity(Number(event.target.value));
    };

    const updateQuantity = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, { quantity });
        await loadCart();
    };

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    };

    return (
        <div className="cart-item-container">
            <div className="delivery-date">
                Delivery date: {dayjs(selectedDeliveryOption?.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
                <img className="product-image" src={cartItem.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">{cartItem.product.name}</div>
                    <div className="product-price">{moneyFormat(cartItem.product.priceCents)}</div>

                    <div className="product-quantity">
                        <div className="product-quantity-container cart-quantity-container">
                            <select value={quantity} onChange={handleQuantityChange}>
                                {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
                                    <option key={v} value={v}>{v}</option>
                                ))}
                            </select>
                        </div>

                        {quantity !== cartItem.quantity && (
                            <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                                Update
                            </span>
                        )}

                        <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                            Delete
                        </span>
                    </div>
                </div>

                <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            </div>
        </div>
    );
}

export function OrderSummary({ cart, deliveryOptions, loadCart }: OrderSummaryProps) {
    if (cart.length === 0) {
        return (
            <div className="order-summary">
                <div className="cart-empty">
                    <div className="cart-empty-icon">🛒</div>
                    <h2 className="cart-empty-title">Your cart is empty</h2>
                    <p className="cart-empty-message">
                        Looks like you haven't added anything yet.
                    </p>
                    <a href="/" className="button-primary cart-empty-cta">
                        Continue shopping
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => (
                <CartItemRow
                    key={cartItem.productId}
                    cartItem={cartItem}
                    deliveryOptions={deliveryOptions}
                    loadCart={loadCart}
                />
            ))}
        </div>
    );
}
