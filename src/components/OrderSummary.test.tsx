import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { OrderSummary } from './OrderSummary';
import {
    mockCartItem,
    mockCartItem2,
    mockDeliveryOption,
} from '../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);
const deliveryOptions = [mockDeliveryOption];

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.put).mockResolvedValue({ data: {} });
    vi.mocked(axios.delete).mockResolvedValue({ data: {} });
});

describe('OrderSummary — empty cart', () => {
    it('shows the empty-cart heading', () => {
        render(<OrderSummary cart={[]} deliveryOptions={[]} loadCart={loadCart} />);
        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });

    it('shows a "Continue shopping" link in the empty state', () => {
        render(<OrderSummary cart={[]} deliveryOptions={[]} loadCart={loadCart} />);
        expect(screen.getByText(/continue shopping/i)).toBeInTheDocument();
    });

    it('"Continue shopping" links to /', () => {
        render(<OrderSummary cart={[]} deliveryOptions={[]} loadCart={loadCart} />);
        expect(screen.getByText(/continue shopping/i)).toHaveAttribute('href', '/');
    });
});

describe('OrderSummary — with items', () => {
    it('renders each cart item\'s product name', () => {
        render(<OrderSummary cart={[mockCartItem, mockCartItem2]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        expect(screen.getByText('Test Laptop')).toBeInTheDocument();
        expect(screen.getByText('Wireless Mouse')).toBeInTheDocument();
    });

    it('renders each cart item\'s formatted price', () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        expect(screen.getByText('$89.99')).toBeInTheDocument();
    });

    it('initialises the quantity select to the cart item\'s saved quantity', () => {
        // mockCartItem.quantity = 2
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        expect(screen.getAllByRole('combobox')[0]).toHaveValue('2');
    });

    it('does not show the Update button when quantity is unchanged', () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        expect(screen.queryByText('Update')).not.toBeInTheDocument();
    });

    it('shows the Update button when quantity is changed', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getAllByRole('combobox')[0], '5');
        expect(screen.getByText('Update')).toBeInTheDocument();
    });

    it('hides the Update button again if quantity is set back to original', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getAllByRole('combobox')[0], '5');
        await userEvent.selectOptions(screen.getAllByRole('combobox')[0], '2');
        expect(screen.queryByText('Update')).not.toBeInTheDocument();
    });

    it('calls PUT /api/cart-items/:id with new quantity on Update', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getAllByRole('combobox')[0], '5');
        await userEvent.click(screen.getByText('Update'));
        expect(axios.put).toHaveBeenCalledWith(`/api/cart-items/${mockCartItem.productId}`, { quantity: 5 });
    });

    it('calls loadCart after updating quantity', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getAllByRole('combobox')[0], '5');
        await userEvent.click(screen.getByText('Update'));
        expect(loadCart).toHaveBeenCalledTimes(1);
    });

    it('calls DELETE /api/cart-items/:id when Delete is clicked', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.click(screen.getByText('Delete'));
        expect(axios.delete).toHaveBeenCalledWith(`/api/cart-items/${mockCartItem.productId}`);
    });

    it('calls loadCart after deleting an item', async () => {
        render(<OrderSummary cart={[mockCartItem]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        await userEvent.click(screen.getByText('Delete'));
        expect(loadCart).toHaveBeenCalledTimes(1);
    });

    it('renders a Delete button per cart item', () => {
        render(<OrderSummary cart={[mockCartItem, mockCartItem2]} deliveryOptions={deliveryOptions} loadCart={loadCart} />);
        expect(screen.getAllByText('Delete')).toHaveLength(2);
    });
});
