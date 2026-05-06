import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { MemoryRouter } from 'react-router';
import { HomePage } from './HomePage';
import { mockCartItem, mockCartItem2, mockProduct, mockProduct2 } from '../../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);
const cart = [mockCartItem, mockCartItem2];

function renderPage(cartItems = cart) {
    return render(
        <MemoryRouter>
            <HomePage cart={cartItems} loadCart={loadCart} />
        </MemoryRouter>
    );
}

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.get).mockResolvedValue({ data: [mockProduct, mockProduct2] });
    vi.mocked(axios.post).mockResolvedValue({ data: {} });
});

describe('HomePage', () => {
    it('sets the page title', async () => {
        renderPage();
        await waitFor(() => {
            expect(document.title).toBe('Ecommerce Project');
        });
    });

    it('fetches products from /api/products on mount', async () => {
        renderPage();
        await waitFor(() => {
            expect(axios.get).toHaveBeenCalledWith('/api/products');
        });
    });

    it('renders product names after fetching', async () => {
        renderPage();
        await waitFor(() => {
            expect(screen.getByText('Test Laptop')).toBeInTheDocument();
            expect(screen.getByText('Wireless Mouse')).toBeInTheDocument();
        });
    });

    it('renders the header with total cart quantity', async () => {
        renderPage();
        // cart has 2 items: quantity 2 + 1 = 3
        await waitFor(() => {
            expect(screen.getByText('3')).toBeInTheDocument();
        });
    });

    it('renders empty grid when API returns no products', async () => {
        vi.mocked(axios.get).mockResolvedValue({ data: [] });
        renderPage();
        await waitFor(() => {
            expect(screen.queryByTestId('product-container')).not.toBeInTheDocument();
        });
    });
});
