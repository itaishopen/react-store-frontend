import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { MemoryRouter } from 'react-router';
import { CheckoutPage } from './CheckoutPage';
import {
    mockCartItem,
    mockCartItem2,
    mockDeliveryOption,
    mockPaymentSummary,
} from '../../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);

function renderPage(cart = [mockCartItem]) {
    vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: [mockDeliveryOption] })   // delivery options
        .mockResolvedValueOnce({ data: mockPaymentSummary });     // payment summary
    return render(
        <MemoryRouter>
            <CheckoutPage cart={cart} loadCart={loadCart} />
        </MemoryRouter>
    );
}

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.put).mockResolvedValue({ data: {} });
    vi.mocked(axios.delete).mockResolvedValue({ data: {} });
    vi.mocked(axios.post).mockResolvedValue({ data: {} });
});

describe('CheckoutPage — item count in header', () => {
    it('shows "0 items" when cart is empty', () => {
        renderPage([]);
        expect(screen.getByText(/0 items/i)).toBeInTheDocument();
    });

    it('shows "1 item" (singular) when cart has one item', () => {
        renderPage([mockCartItem]);
        expect(screen.getByText(/1 item/i)).toBeInTheDocument();
        expect(screen.queryByText(/1 items/i)).not.toBeInTheDocument();
    });

    it('shows "2 items" when cart has two items', () => {
        renderPage([mockCartItem, mockCartItem2]);
        expect(screen.getByText(/2 items/i)).toBeInTheDocument();
    });
});

describe('CheckoutPage — data fetching', () => {
    it('fetches delivery options on mount', async () => {
        renderPage();
        await waitFor(() => {
            expect(axios.get).toHaveBeenCalledWith(
                '/api/delivery-options?expand=estimatedDeliveryTime'
            );
        });
    });

    it('fetches payment summary on mount', async () => {
        renderPage();
        await waitFor(() => {
            expect(axios.get).toHaveBeenCalledWith('/api/payment-summary');
        });
    });
});

describe('CheckoutPage — layout', () => {
    it('renders the page title', () => {
        renderPage();
        expect(screen.getByText('Review your order')).toBeInTheDocument();
    });

    it('renders the "Payment Summary" section', () => {
        renderPage();
        expect(screen.getByText('Payment Summary')).toBeInTheDocument();
    });

    it('renders the empty cart state when cart is empty', () => {
        renderPage([]);
        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });
});
