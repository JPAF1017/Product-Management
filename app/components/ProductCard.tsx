import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const subtotal = product.price * product.quantity;
  const isLowStock = product.quantity < 5;

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden border-2 transition-all hover:shadow-lg ${
      isLowStock ? 'border-red-400' : 'border-gray-200'
    }`}>
      <div className="relative h-48 w-full">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        <div className="flex items-center mb-2">
          <span className="text-yellow-400">{'★'.repeat(Math.floor(product.rating))}</span>
          <span className="text-gray-300">{'★'.repeat(5 - Math.floor(product.rating))}</span>
          <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

        <div className="space-y-2 mb-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Price:</span>
            <span className="font-medium text-gray-900">${product.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Quantity:</span>
            <span className={`font-medium ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
              {product.quantity}
              {isLowStock && <span className="ml-1 text-xs">(Low Stock)</span>}
            </span>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <span className="text-gray-800">Subtotal:</span>
            <span className="text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
          <button
            onClick={() => onAddToCart(product.id)}
            className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors text-sm font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
