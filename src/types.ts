import { ProductSize } from './data';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  size: ProductSize;
  price: number;
  quantity: number;
  image: string;
  description?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
}
