import { render, screen } from '@testing-library/react';
import axios from 'axios';
import { ProductsGrid } from './ProductsGrid';
import { mockProduct, mockProduct2 } from '../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

vi.mocked(axios.post).mockResolvedValue({ data: {} });

const loadCart = vi.fn().mockResolvedValue(undefined);

describe('ProductsGrid', () => {
    it('renders a product card for each product', () => {
        render(<ProductsGrid products={[mockProduct, mockProduct2]} loadCart={loadCart} />);
        expect(screen.getAllByTestId('product-container')).toHaveLength(2);
    });

    it('renders each product name', () => {
        render(<ProductsGrid products={[mockProduct, mockProduct2]} loadCart={loadCart} />);
        expect(screen.getByText('Test Laptop')).toBeInTheDocument();
        expect(screen.getByText('Wireless Mouse')).toBeInTheDocument();
    });

    it('renders nothing when products list is empty', () => {
        render(<ProductsGrid products={[]} loadCart={loadCart} />);
        expect(screen.queryByTestId('product-container')).not.toBeInTheDocument();
    });

    it('renders a single product correctly', () => {
        render(<ProductsGrid products={[mockProduct]} loadCart={loadCart} />);
        expect(screen.getAllByTestId('product-container')).toHaveLength(1);
    });
});
