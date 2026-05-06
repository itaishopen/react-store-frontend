import { Link } from "react-router";
import type { Header } from "../types/header";
import './Header.css';

export function Header({ cart }: Header) {
    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    return (
        <header className="header">
            <div className="header-inner">

                <Link to="/" className="header-logo">
                    <span className="header-logo-text">Shop</span>
                </Link>

                <div className="header-search">
                    <input className="search-bar" type="text" placeholder="Search products…" />
                    <button className="search-button" aria-label="Search">
                        <img className="search-icon" src="images/icons/search-icon.png" alt="" />
                    </button>
                </div>

                <nav className="header-nav">
                    <Link className="nav-link orders-link" to="/orders">
                        Orders
                    </Link>

                    <Link className="nav-link cart-link" to="/checkout">
                        <img className="cart-icon" src="images/icons/cart-icon.png" alt="Cart" />
                        <span className="cart-text">Cart</span>
                        {totalQuantity > 0 && (
                            <span className="cart-quantity">{totalQuantity}</span>
                        )}
                    </Link>
                </nav>

            </div>
        </header>
    );
}
