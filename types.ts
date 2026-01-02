
export type Page = 'HOME' | 'BROWSE' | 'DETAIL' | 'DASHBOARD' | 'CHECKOUT' | 'SELLER_PANEL';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  isSeller: boolean;
  balance: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Product {
  id: string;
  title: string;
  categoryId: string;
  game: string;
  price: number;
  currency: string;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  deliverySpeed: string; // e.g., "10 mins"
  stock: number;
  description: string;
  image: string;
  isFeatured?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}

export interface MarketplaceState {
  user: User | null;
  currentPage: Page;
  selectedProductId: string | null;
  searchQuery: string;
  cart: Product[];
  selectedCategory: string | null;
}
