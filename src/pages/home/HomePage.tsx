import axios from 'axios';
import { useEffect, useState } from 'react';
import type { CartItem } from '../../types/cart-item';
import type { Product } from '../../types/product';
import { Header } from '../../components/Header';
import './HomePage.css';
import { ProductsGrid } from '../../components/ProductsGrid.tsx';

type HomePageProps = {
    cart: CartItem[];
    loadCart: () => Promise<void>;
};

export function HomePage({ cart, loadCart }: HomePageProps) {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products');
            setProducts(response.data);
        };

        getHomeData();
    }, []);

    return (
        <>
            <title>Ecommerce Project</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}
