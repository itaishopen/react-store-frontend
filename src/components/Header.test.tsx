import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Header } from './Header';
import { mockCartItem, mockCartItem2 } from '../test/fixtures';

function renderHeader(cart = [mockCartItem]) {
    return render(
        <MemoryRouter>
            <Header cart={cart} />
        </MemoryRouter>
    );
}

describe('Header', () => {
    it('renders the brand logo text', () => {
        renderHeader();
        expect(screen.getByText('Shop')).toBeInTheDocument();
    });

    it('renders the search bar', () => {
        renderHeader();
        expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    });

    it('renders the Orders link', () => {
        renderHeader();
        expect(screen.getByText('Orders')).toBeInTheDocument();
    });

    it('renders the Cart link', () => {
        renderHeader();
        expect(screen.getByText('Cart')).toBeInTheDocument();
    });

    it('shows total quantity summed from all cart items', () => {
        renderHeader([mockCartItem, mockCartItem2]);
        // mockCartItem.quantity=2, mockCartItem2.quantity=1 → total 3
        expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('shows correct quantity for a single item', () => {
        renderHeader([mockCartItem]);
        expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('does not render the quantity badge when cart is empty', () => {
        renderHeader([]);
        expect(screen.queryByText(/^\d+$/)).not.toBeInTheDocument();
    });

    it('Orders link points to /orders', () => {
        renderHeader();
        expect(screen.getByText('Orders').closest('a')).toHaveAttribute('href', '/orders');
    });

    it('Cart link points to /checkout', () => {
        renderHeader();
        expect(screen.getByText('Cart').closest('a')).toHaveAttribute('href', '/checkout');
    });
});
