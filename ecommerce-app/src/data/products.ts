// src/data/products.ts
import { Product } from '../types';

// src/data/products.ts - CON IMÁGENES REALES
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with A17 Pro chip',
    price: 999,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop',
    category: 'Electronics',
    rating: 4.8,
    reviews: 1234,
    inStock: true,
    discount: 10,
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    description: 'Powerful laptop with M3 Max chip',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    category: 'Electronics',
    rating: 4.9,
    reviews: 856,
    inStock: true,
  },
  {
    id: 3,
    name: 'AirPods Pro 2',
    description: 'Active noise cancellation',
    price: 249,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop',
    category: 'Electronics',
    rating: 4.7,
    reviews: 2341,
    inStock: true,
    discount: 15,
  },
  {
    id: 4,
    name: 'Nike Air Max 270',
    description: 'Comfortable running shoes',
    price: 150,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Clothing',
    rating: 4.5,
    reviews: 892,
    inStock: true,
  },
  {
    id: 5,
    name: "Levi's 501 Jeans",
    description: 'Classic straight fit jeans',
    price: 89,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    category: 'Clothing',
    rating: 4.4,
    reviews: 1423,
    inStock: true,
    discount: 25,
  },
  {
    id: 6,
    name: 'Clean Code Book',
    description: 'Software craftsmanship handbook',
    price: 42,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
    category: 'Books',
    rating: 4.9,
    reviews: 3456,
    inStock: true,
  },
  {
    id: 7,
    name: 'Yoga Mat Pro',
    description: 'Extra thick non-slip exercise mat',
    price: 35,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
    category: 'Sports',
    rating: 4.5,
    reviews: 1234,
    inStock: true,
    discount: 15,
  },
  {
    id: 8,
    name: 'Smart LED Bulbs',
    description: 'WiFi enabled color changing bulbs',
    price: 49,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25856cdd1?w=400&h=400&fit=crop',
    category: 'Home & Garden',
    rating: 4.5,
    reviews: 2345,
    inStock: true,
  },
];

export const getProductById = (id: number): Product | undefined => {
  return PRODUCTS.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return PRODUCTS.filter((product) => product.category === category);
};

export const getFeaturedProducts = (limit: number = 6): Product[] => {
  return PRODUCTS.filter((product) => product.inStock)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const getDiscountedProducts = (): Product[] => {
  return PRODUCTS.filter((product) => product.discount && product.discount > 0);
};