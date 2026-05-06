import type { Product } from '../types/product';
import { Product as ProductComponent } from './Product';
import './ProductsGrid.css';

type ProductsGridProps = {
    products: Product[];
    loadCart: () => Promise<void>;
};

export function ProductsGrid({ products, loadCart }: ProductsGridProps) {
    return (
        <div className="products-grid">
            {products.map((product) => {
                return (
                    <ProductComponent key={product.id} product={product} loadCart={loadCart} />
                );
            })}
        </div>
    );
}
