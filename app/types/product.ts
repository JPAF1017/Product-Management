export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specifications: string;
  rating: number;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
