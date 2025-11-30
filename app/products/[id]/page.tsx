'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Product } from '@/app/types/product';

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

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    // Load products from localStorage
    const storedProducts = localStorage.getItem('products');
    const products = storedProducts ? JSON.parse(storedProducts) : defaultProducts;
    const foundProduct = products.find((p: Product) => p.id === id);
    setProduct(foundProduct || null);
  }, [id]);

  const handleAddToCart = () => {
    setIsInCart(true);
    setCartQuantity(1);
    alert('Product added to cart!');
  };

  const handleIncreaseQuantity = () => {
    setCartQuantity(prev => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    if (cartQuantity > 1) {
      setCartQuantity(prev => prev - 1);
    } else {
      setIsInCart(false);
      setCartQuantity(0);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => router.push('/')}
            className="mb-4 text-blue-600 hover:text-blue-800"
          >
            ← Back to Products
          </button>
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600">Product not found</p>
          </div>
        </div>
      </div>
    );
  }

  const isLowStock = product.quantity < 5;
  const subtotal = product.price * product.quantity;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => router.push('/')}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Product Image */}
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              <div className="flex items-center mb-6">
                <span className="text-yellow-400 text-xl">
                  {'★'.repeat(Math.floor(product.rating))}
                </span>
                <span className="text-gray-300 text-xl">
                  {'★'.repeat(5 - Math.floor(product.rating))}
                </span>
                <span className="text-gray-600 ml-2">({product.rating} / 5)</span>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Specifications</h2>
                <p className="text-gray-700 whitespace-pre-line">{product.specifications}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Price</p>
                    <p className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Stock Quantity</p>
                    <p className={`text-2xl font-bold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                      {product.quantity}
                      {isLowStock && <span className="text-sm ml-2">(Low Stock!)</span>}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600 text-sm">Subtotal (Price × Quantity)</p>
                    <p className="text-3xl font-bold text-green-600">${subtotal.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Cart Controls */}
              {!isInCart ? (
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 transition-colors text-lg font-semibold"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={handleDecreaseQuantity}
                      className="bg-red-500 text-white w-12 h-12 rounded-lg hover:bg-red-600 transition-colors text-xl font-bold"
                    >
                      -
                    </button>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Quantity in Cart</p>
                      <p className="text-2xl font-bold text-gray-900">{cartQuantity}</p>
                    </div>
                    <button
                      onClick={handleIncreaseQuantity}
                      className="bg-green-500 text-white w-12 h-12 rounded-lg hover:bg-green-600 transition-colors text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-center text-sm text-green-600 font-medium">
                    ✓ Added to Cart
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
