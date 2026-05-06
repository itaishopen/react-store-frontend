import axios from 'axios';
import { useState, useEffect } from 'react';
import type { CartItem } from '../../types/cart-item';
import type { DeliveryOption } from '../../types/delivery-option';
import type { PaymentSummary as PaymentSummaryType } from '../../types/payment-summary';
import { OrderSummary } from '../../components/OrderSummary';
import { PaymentSummary } from '../../components/PaymentSummary';
import './checkout-header.css';
import './CheckoutPage.css';

type CheckoutPageProps = {
    cart: CartItem[];
    loadCart: () => Promise<void>;
};

export function CheckoutPage({ cart, loadCart }: CheckoutPageProps) {
    const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
    const [paymentSummary, setPaymentSummary] = useState<PaymentSummaryType | null>(null);

    useEffect(() => {
        const fetchCheckoutData = async () => {
            let response = await axios.get(
                '/api/delivery-options?expand=estimatedDeliveryTime'
            );
            setDeliveryOptions(response.data);

            response = await axios.get('/api/payment-summary');
            setPaymentSummary(response.data);
        };

        fetchCheckoutData();
    }, [cart]);

    return (
        <>
            <title>Checkout</title>

            <div className="checkout-header">
                <div className="header-content">

                    <div className="checkout-header-middle-section">
                        Checkout (
                        <a className="return-to-home-link" href="/">
                            {cart.length} {cart.length === 1 ? 'item' : 'items'}
                        </a>
                        )
                    </div>

                    <div className="checkout-header-right-section">
                        <img src="images/icons/checkout-lock-icon.png" />
                    </div>
                </div>
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                </div>
            </div>
        </>
    );
}
