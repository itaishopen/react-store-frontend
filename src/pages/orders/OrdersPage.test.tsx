import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { MemoryRouter } from 'react-router';
import { OrdersPage } from './OrdersPage';
import { mockCartItem, mockOrder } from '../../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const cart = [mockCartItem];

function renderPage(orders = [mockOrder]) {
    vi.mocked(axios.get).mockResolvedValue({ data: orders });
    return render(
        <MemoryRouter>
            <OrdersPage cart={cart} />
        </MemoryRouter>
    );
}

beforeEach(() => {
    vi.clearAllMocks();
});

describe('OrdersPage', () => {
    it('sets the page title', async () => {
        renderPage();
        await waitFor(() => {
            expect(document.title).toBe('Orders');
        });
    });

    it('fetches orders from /api/orders?expand=products on mount', async () => {
        renderPage();
        await waitFor(() => {
            expect(axios.get).toHaveBeenCalledWith('/api/orders?expand=products');
        });
    });

    it('renders the order ID', async () => {
        renderPage();
        await waitFor(() => {
            expect(screen.getByText('order-abc-123')).toBeInTheDocument();
        });
    });

    it('renders the product name inside the order', async () => {
        renderPage();
        await waitFor(() => {
            expect(screen.getByText('Test Laptop')).toBeInTheDocument();
        });
    });

    it('renders the product quantity', async () => {
        renderPage();
        await waitFor(() => {
            expect(screen.getByText(/quantity: 2/i)).toBeInTheDocument();
        });
    });

    it('renders the "Track package" button for each order product', async () => {
        renderPage();
        await waitFor(() => {
            expect(screen.getByText(/track package/i)).toBeInTheDocument();
        });
    });

    it('renders no order cards when order list is empty', async () => {
        renderPage([]);
        await waitFor(() => {
            expect(screen.queryByText(/order id/i)).not.toBeInTheDocument();
        });
    });

    it('renders multiple orders', async () => {
        renderPage([mockOrder, { ...mockOrder, id: 'order-xyz-456' }]);
        await waitFor(() => {
            expect(screen.getByText('order-abc-123')).toBeInTheDocument();
            expect(screen.getByText('order-xyz-456')).toBeInTheDocument();
        });
    });

    it('renders the header with cart quantity', async () => {
        renderPage();
        // cart has 1 item with quantity 2
        await waitFor(() => {
            expect(screen.getByText('2')).toBeInTheDocument();
        });
    });
});
