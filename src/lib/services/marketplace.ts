// lib/services/marketplace.ts
import { FilterState, Product } from '@/types/marketplace';

// Mock database of products
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Pressing iron',
    category: 'equipment',
    price: 10000,
    isFree: false,
    imageUrl: '/images/products/1.jpg',
    description: 'Slightly used pressing iron in good condition',
    location: 'Malingo',
    condition: 'good',
    seller: {
      id: 'user1',
      name: 'John Doe',
      avatar: '/avatars/user1.jpg',
      rating: 4.5,
      responseTime: '1 hour',
      totalSales: 12,
      joinedDate: '2023-01-15',
      isVerified: true
    },
    createdAt: '2025-05-15T10:30:00Z',
    updatedAt: '2025-05-15T10:30:00Z',
    status: 'active',
    views: 45,
    favoriteCount: 3
  },
  {
    id: '2',
    name: 'Plantain',
    category: 'organic',
    price: 1000,
    isFree: false,
    imageUrl: '/images/products/2.jpg',
    description: 'Fresh organic plantain from local farm',
    location: 'Checkpoint',
    condition: 'new',
    seller: {
      id: 'user2',
      name: 'Jane Smith',
      avatar: '/avatars/user2.jpg',
      rating: 4.8,
      responseTime: '30 minutes',
      totalSales: 28,
      joinedDate: '2022-11-05',
      isVerified: true
    },
    createdAt: '2025-06-01T14:20:00Z',
    updatedAt: '2025-06-01T14:20:00Z',
    status: 'active',
    views: 32,
    favoriteCount: 5
  },
  {
    id: '3',
    name: 'Container',
    category: 'plastic',
    price: 1000,
    isFree: false,
    imageUrl: '/images/products/3.jpg',
    description: 'Reusable plastic container, perfect for storage',
    location: 'Muea',
    condition: 'like-new',
    seller: {
      id: 'user3',
      name: 'Robert Johnson',
      avatar: '/avatars/user3.jpg',
      rating: 4.2,
      responseTime: '2 hours',
      totalSales: 7,
      joinedDate: '2024-02-20',
      isVerified: false
    },
    createdAt: '2025-05-28T09:15:00Z',
    updatedAt: '2025-05-28T09:15:00Z',
    status: 'active',
    views: 18,
    favoriteCount: 1
  },
  {
    id: '4',
    name: 'Shoes',
    category: 'clothing',
    price: 0,
    isFree: true,
    imageUrl: '/images/products/4.jpg',
    description: 'Gently used shoes, size 42',
    location: 'Limbe',
    condition: 'good',
    seller: {
      id: 'user4',
      name: 'Mary Williams',
      avatar: '/avatars/user4.jpg',
      rating: 4.9,
      responseTime: '45 minutes',
      totalSales: 19,
      joinedDate: '2023-08-12',
      isVerified: true
    },
    createdAt: '2025-06-05T16:40:00Z',
    updatedAt: '2025-06-05T16:40:00Z',
    status: 'active',
    views: 27,
    favoriteCount: 8
  }
];

export const fetchFeaturedProducts = async (): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockProducts;
};

export const fetchProductById = async (id: string): Promise<Product | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockProducts.find(product => product.id === id) || null;
};

export const fetchFilteredProducts = async (filters: FilterState): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 700));
  
  let filteredProducts = [...mockProducts];
  
  // Apply search filter
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredProducts = filteredProducts.filter(product => 
      product.name.toLowerCase().includes(searchTerm) || 
      product.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply category filter
  if (filters.categories.length > 0) {
    filteredProducts = filteredProducts.filter(product => 
      filters.categories.includes(product.category)
    );
  }
  
  // Apply location filter
  if (filters.locations.length > 0) {
    filteredProducts = filteredProducts.filter(product => 
      filters.locations.includes(product.location)
    );
  }
  
  // Apply pricing filter
  if (filters.pricing) {
    switch (filters.pricing) {
      case 'Free':
        filteredProducts = filteredProducts.filter(product => product.isFree);
        break;
      case 'High price':
        filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'Low prices':
        filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'Discounted':
        // In a real app, you'd have a discounted field or logic
        filteredProducts = filteredProducts.filter(product => product.price < 5000 && !product.isFree);
        break;
    }
  }
  
  return filteredProducts;
};

export const fetchUserListings = async (userId: string): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 400));
  
  // Filter products by userId to simulate fetching user's listings
  const userListings = mockProducts.filter(product => product.seller.id === userId);
  
  return userListings;
};

export const createListing = async (formData: FormData): Promise<{ success: boolean; id?: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, you'd send this to your API
  console.log('Creating listing with data:', Object.fromEntries(formData));
  
  // Return a mock success response
  return {
    success: true,
    id: 'new-product-' + Date.now()
  };
};