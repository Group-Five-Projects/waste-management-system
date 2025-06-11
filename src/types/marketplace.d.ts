// types/marketplace.ts
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  isFree: boolean;
  imageUrl: string;
  description: string;
  location: string;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  seller: Seller;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'sold' | 'pending' | 'expired';
  views: number;
  favoriteCount: number;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseTime: string;
  totalSales: number;
  joinedDate: string;
  isVerified: boolean;
}

export interface FilterState {
  search: string;
  categories: string[];
  locations: string[];
  pricing: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string[];
  sortBy?: 'newest' | 'oldest' | 'price-low' | 'price-high' | 'popular';
}

export interface ListingFormData {
  name: string;
  category: string;
  price: string;
  isFree: boolean;
  description: string;
  image: File | null;
  location: string;
}

export interface ProductCategory {
  id: string;
  name: string;
}