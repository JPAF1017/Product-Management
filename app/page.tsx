'use client';

import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import AddProductForm from './components/AddProductForm';
import Cart from './components/Cart';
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
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Array<{ productId: string; quantity: number }>>([]);

  // Load products from localStorage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
  }, []);

  useEffect(() => {
    // Filter products by category
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, products]);

  const handleProductAdded = (product: Product) => {
    const updatedProducts = [...products, product];
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setIsAddProductOpen(false);
  };

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCartItems(prev => {
      const existingItem = prev.find(item => item.productId === productId);
      const currentCartQuantity = existingItem ? existingItem.quantity : 0;
      
      // Check if adding one more would exceed stock
      if (currentCartQuantity >= product.quantity) {
        alert(`Cannot add more items. Only ${product.quantity} in stock.`);
        return prev;
      }

      if (existingItem) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { productId, quantity: 1 }];
      }
    });
    alert(`Product added to cart!`);
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const calculateTotalValue = (): number => {
    return products.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  const calculateDisplayTotal = (): number => {
    return filteredProducts.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
              <p className="text-sm text-gray-600 mt-1">Manage your inventory efficiently</p>
            </div>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm"
            >
              + Add Product
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-sm"
            >
              🛒 Cart
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                } shadow-sm`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Products</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{products.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600">Displayed Products</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{filteredProducts.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600">
              {selectedCategory === 'All' ? 'Total Inventory Value' : `${selectedCategory} Value`}
            </h3>
            <p className="text-3xl font-bold text-green-600 mt-2">
              ${calculateDisplayTotal().toFixed(2)}
            </p>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No products found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

        {/* Overall Total */}
        {selectedCategory !== 'All' && (
          <div className="mt-8 bg-linear-to-r from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Overall Total Inventory Value</h3>
                <p className="text-sm opacity-90">All products across all categories</p>
              </div>
              <p className="text-4xl font-bold">${calculateTotalValue().toFixed(2)}</p>
            </div>
          </div>
        )}
      </main>

      {/* Add Product Modal */}
      {isAddProductOpen && (
        <AddProductForm
          onProductAdded={handleProductAdded}
          onClose={() => setIsAddProductOpen(false)}
        />
      )}

      {/* Cart Modal */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        products={products}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
    </div>
  );
}
