import dayjs from 'dayjs';
import axios from 'axios';
import type { CartItem } from '../types/cart-item';
import type { DeliveryOption } from '../types/delivery-option';
import { moneyFormat } from '../utils/money';
import './DeliveryOptions.css';

type DeliveryOptionsProps = {
    cartItem: CartItem;
    deliveryOptions: DeliveryOption[];
    loadCart: () => Promise<void>;
};

export function DeliveryOptions({ cartItem, deliveryOptions, loadCart }: DeliveryOptionsProps) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {
                let priceString = 'FREE Shipping';

                if (deliveryOption.priceCents > 0) {
                    priceString = `${moneyFormat(deliveryOption.priceCents)} - Shipping`;
                }

                const updateDeliveryOption = async () => {
                    await axios.put(`/api/cart-items/${cartItem.productId}`, {
                        deliveryOptionId: deliveryOption.id
                    });
                    await loadCart();
                };

                return (
                    <div key={deliveryOption.id} className="delivery-option"
                         onClick={updateDeliveryOption}>
                        <input type="radio"
                               checked={deliveryOption.id === cartItem.deliveryOptionId}
                               onChange={() => {}}
                               className="delivery-option-input"
                               name={`delivery-option-${cartItem.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {priceString}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
