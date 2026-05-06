import axios from 'axios';
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import type { Product as ProductType } from '../types/product';
import { moneyFormat } from '../utils/money.ts';
import './Product.css';

type ProductProps = {
    product: ProductType;
    loadCart: () => Promise<void>;
};

export function Product({ product, loadCart }: ProductProps) {
    const [quantity, setQuantity] = useState(1);

    const addToCart = async () => {
        await axios.post('/api/cart-items', {
            productId: product.id,
            quantity
        });
        await loadCart();
    };

    const selectQuantity = (event: ChangeEvent<HTMLSelectElement>) => {
        const quantitySelected = Number(event.target.value);
        setQuantity(quantitySelected);
    };

    return (
        <div className="product-container"
             data-testid="product-container">
            <div className="product-image-container">
                <img className="product-image"
                     data-testid="product-image"
                     src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <img className="product-rating-stars"
                     data-testid="product-rating-stars-image"
                     src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                {moneyFormat(product.priceCents)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={selectQuantity}>
                    {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
                        <option key={value} value={value}>
                            {value}
                        </option>
                    ))}
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart">
                <img src="images/icons/checkmark.png" />
                Added
            </div>

            <button className="add-to-cart-button button-primary"
                    data-testid="add-to-cart-button"
                    onClick={addToCart}>
                Add to Cart
            </button>
        </div>
    );
}
