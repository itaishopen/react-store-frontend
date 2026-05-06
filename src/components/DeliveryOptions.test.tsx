import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { DeliveryOptions } from './DeliveryOptions';
import { mockCartItem, mockDeliveryOption, mockDeliveryOptionPaid } from '../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);
const allOptions = [mockDeliveryOption, mockDeliveryOptionPaid];

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.put).mockResolvedValue({ data: {} });
});

describe('DeliveryOptions', () => {
    it('renders a row for each delivery option', () => {
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={allOptions} loadCart={loadCart} />);
        expect(screen.getAllByRole('radio')).toHaveLength(2);
    });

    it('shows "FREE Shipping" for options with priceCents = 0', () => {
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={[mockDeliveryOption]} loadCart={loadCart} />);
        expect(screen.getByText('FREE Shipping')).toBeInTheDocument();
    });

    it('shows price for paid options', () => {
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={[mockDeliveryOptionPaid]} loadCart={loadCart} />);
        // 599 / 1000 = 0.60
        expect(screen.getByText('$0.60 - Shipping')).toBeInTheDocument();
    });

    it('marks the cart item\'s current delivery option as checked', () => {
        // mockCartItem.deliveryOptionId = 'delivery-free'
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={allOptions} loadCart={loadCart} />);
        const radios = screen.getAllByRole('radio');
        expect(radios[0]).toBeChecked();
        expect(radios[1]).not.toBeChecked();
    });

    it('calls PUT /api/cart-items/:id with deliveryOptionId on click', async () => {
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={allOptions} loadCart={loadCart} />);
        await userEvent.click(screen.getAllByRole('radio')[1]);
        expect(axios.put).toHaveBeenCalledWith(`/api/cart-items/${mockCartItem.productId}`, {
            deliveryOptionId: mockDeliveryOptionPaid.id,
        });
    });

    it('calls loadCart after selecting an option', async () => {
        render(<DeliveryOptions cartItem={mockCartItem} deliveryOptions={allOptions} loadCart={loadCart} />);
        await userEvent.click(screen.getAllByRole('radio')[1]);
        expect(loadCart).toHaveBeenCalledTimes(1);
    });
});
