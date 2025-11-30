'use client';

import { Product } from '../types/product';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  cartItems: Array<{ productId: string; quantity: number }>;
  setCartItems: React.Dispatch<React.SetStateAction<Array<{ productId: string; quantity: number }>>>;
}

export default function Cart({ isOpen, onClose, products, cartItems, setCartItems }: CartProps) {
  const getProductById = (id: string): Product | undefined => {
    return products.find(p => p.id === id);
  };

  const increaseQuantity = (productId: string) => {
    const product = getProductById(productId);
    if (!product) return;

    setCartItems(prev => {
      const existing = prev.find(item => item.productId === productId);
      
      // Check if increasing would exceed stock
      if (existing && existing.quantity >= product.quantity) {
        alert(`Cannot add more. Only ${product.quantity} in stock.`);
        return prev;
      }

      if (existing) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { productId, quantity: 1 }];
      }
    });
  };

  const decreaseQuantity = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prev.filter(item => item.productId !== productId);
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
  };

  const calculateTotal = (): number => {
    return cartItems.reduce((total, item) => {
      const product = getProductById(item.productId);
      if (product) {
        return total + (product.price * item.quantity);
      }
      return total;
    }, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Your cart is empty</p>
              <button
                onClick={onClose}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {cartItems.map(item => {
                  const product = getProductById(item.productId);
                  if (!product) return null;

                  const subtotal = product.price * item.quantity;

                  return (
                    <div key={item.productId} className="bg-gray-50 rounded-lg p-4 flex gap-4">
                      <div className="w-24 h-24 relative shrink-0">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                        <p className="text-sm text-gray-700">
                          ${product.price.toFixed(2)} × {item.quantity} = 
                          <span className="font-bold text-green-600 ml-1">
                            ${subtotal.toFixed(2)}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => decreaseQuantity(item.productId)}
                            className="bg-red-500 text-white w-8 h-8 rounded hover:bg-red-600 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => increaseQuantity(item.productId)}
                            className="bg-green-500 text-white w-8 h-8 rounded hover:bg-green-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-semibold text-gray-800">Total:</span>
                  <span className="text-3xl font-bold text-green-600">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={clearCart}
                    className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-semibold"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
