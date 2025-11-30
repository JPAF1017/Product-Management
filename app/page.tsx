'use client';

import { useState } from 'react';
import ProductCard from './components/ProductCard';
import { Product } from './types/product';

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    category: 'Electronics',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.',
    specifications: 'Bluetooth 5.0\n30-hour battery life\nActive noise cancellation\nFoldable design\nBuilt-in microphone',
    rating: 4.5,
    price: 299.99,
    quantity: 3,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
  },
  {
    id: '2',
    name: 'Smart Watch',
    category: 'Electronics',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitoring, and smartphone notifications.',
    specifications: '1.4" AMOLED display\nWater resistant (5ATM)\nGPS tracking\n7-day battery life\nHeart rate & sleep monitoring',
    rating: 4.8,
    price: 249.99,
    quantity: 15,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
  },
  {
    id: '3',
    name: 'Laptop Backpack',
    category: 'Clothing',
    description: 'Durable and stylish laptop backpack with multiple compartments and USB charging port.',
    specifications: 'Water-resistant material\nFits up to 17" laptops\nUSB charging port\nAnti-theft pocket\nPadded shoulder straps',
    rating: 4.3,
    price: 59.99,
    quantity: 8,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
  },
];

export default function Home() {
  const [products] = useState<Product[]>(defaultProducts);

  const handleAddToCart = (productId: string) => {
    alert(`Product ${productId} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
            <p className="text-sm text-gray-600 mt-1">Manage your inventory efficiently</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
