
import { Category, Product, MarketplaceState } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Game Currency', icon: '💰', color: '#f59e0b' },
  { id: '2', name: 'Game Accounts', icon: '👤', color: '#3b82f6' },
  { id: '3', name: 'Items', icon: '⚔️', color: '#ef4444' },
  { id: '4', name: 'Boosting', icon: '⚡', color: '#10b981' },
  { id: '5', name: 'Gift Cards', icon: '🎫', color: '#8b5cf6' },
  { id: '6', name: 'Software', icon: '💻', color: '#6366f1' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: '1,000,000 Elden Ring Runes - Instant Delivery',
    categoryId: '1',
    game: 'Elden Ring',
    price: 12.50,
    currency: 'USD',
    sellerId: 's1',
    sellerName: 'RuneMaster_v2',
    sellerRating: 4.9,
    deliverySpeed: '5 mins',
    stock: 50,
    description: 'Safest runes on the market. Hand-farmed by professional players.',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&auto=format&fit=crop',
    isFeatured: true
  },
  {
    id: 'p2',
    title: 'Valorant Immortal Account - All Agents Unlocked',
    categoryId: '2',
    game: 'Valorant',
    price: 145.00,
    currency: 'USD',
    sellerId: 's2',
    sellerName: 'EliteGamingStore',
    sellerRating: 4.8,
    deliverySpeed: 'Manual',
    stock: 1,
    description: 'Peak Immortal 3, 40+ skins including Prime Vandal. Full email access provided.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop',
    isFeatured: true
  },
  {
    id: 'p3',
    title: '5,000 Robux - Cheap & Safe',
    categoryId: '1',
    game: 'Roblox',
    price: 35.99,
    currency: 'USD',
    sellerId: 's3',
    sellerName: 'BloxShop',
    sellerRating: 4.7,
    deliverySpeed: '1 hour',
    stock: 200,
    description: 'Group funds transfer. Fast and secure method.',
    image: 'https://images.unsplash.com/photo-1605895617484-fe9f9c0e3590?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'p4',
    title: 'Steam $50 Wallet Card Global',
    categoryId: '5',
    game: 'Steam',
    price: 48.50,
    currency: 'USD',
    sellerId: 's4',
    sellerName: 'GlobalCards',
    sellerRating: 5.0,
    deliverySpeed: 'Instant',
    stock: 100,
    description: 'Digital code delivered instantly after payment.',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=400&auto=format&fit=crop',
  }
];

export const INITIAL_STATE: MarketplaceState = {
  user: {
    id: 'u123',
    username: 'Guest_User',
    email: 'guest@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    isSeller: true,
    balance: 250.00
  },
  currentPage: 'HOME',
  selectedProductId: null,
  searchQuery: '',
  cart: [],
  selectedCategory: null,
};
