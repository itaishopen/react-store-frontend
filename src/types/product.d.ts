export type Product = {
    id: number;
    image: string;
    name: string;
    rating: { stars: number; count: number };
    keyWords: string;
    priceCents: number;
    createdAt: Date;
    updatedAt: Date;
};