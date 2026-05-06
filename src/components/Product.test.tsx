import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { Product } from './Product';
import { mockProduct } from '../test/fixtures';

vi.mock('axios', () => ({
    default: {
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
    },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.post).mockResolvedValue({ data: {} });
});

describe('Product', () => {
    it('renders the product name', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        expect(screen.getByText('Test Laptop')).toBeInTheDocument();
    });

    it('renders the formatted price', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        // 89990 / 1000 = 89.99
        expect(screen.getByText('$89.99')).toBeInTheDocument();
    });

    it('renders the rating count', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        expect(screen.getByText('230')).toBeInTheDocument();
    });

    it('renders the product image with data-testid', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        expect(screen.getByTestId('product-image')).toHaveAttribute('src', mockProduct.image);
    });

    it('renders the Add to Cart button', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        expect(screen.getByTestId('add-to-cart-button')).toBeInTheDocument();
    });

    it('quantity select defaults to 1', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        expect(screen.getByRole('combobox')).toHaveValue('1');
    });

    it('quantity select has options 1 through 10', () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        const options = screen.getAllByRole('option');
        expect(options).toHaveLength(10);
        expect(options[0]).toHaveValue('1');
        expect(options[9]).toHaveValue('10');
    });

    it('updates the selected quantity when the select changes', async () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getByRole('combobox'), '4');
        expect(screen.getByRole('combobox')).toHaveValue('4');
    });

    it('calls POST /api/cart-items with productId and quantity=1 by default', async () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        await userEvent.click(screen.getByTestId('add-to-cart-button'));
        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: mockProduct.id,
            quantity: 1,
        });
    });

    it('calls POST with the selected quantity', async () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        await userEvent.selectOptions(screen.getByRole('combobox'), '3');
        await userEvent.click(screen.getByTestId('add-to-cart-button'));
        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: mockProduct.id,
            quantity: 3,
        });
    });

    it('calls loadCart after adding to cart', async () => {
        render(<Product product={mockProduct} loadCart={loadCart} />);
        await userEvent.click(screen.getByTestId('add-to-cart-button'));
        expect(loadCart).toHaveBeenCalledTimes(1);
    });
});
