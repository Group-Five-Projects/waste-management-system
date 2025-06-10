// contexts/MarketplaceContext.tsx
'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface FilterOptions {
  category: string[];
  location: string[];
  pricing: string[];
  priceRange: [number, number];
  sortBy: string;
  rating: number;
}

export interface MarketplaceState {
  searchQuery: string;
  filters: FilterOptions;
  currentTab: 'all' | 'mySales';
  products: any[]; // You can replace with your Product type
  filteredProducts: any[];
  loading: boolean;
}

type MarketplaceAction =
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERS'; payload: FilterOptions }
  | { type: 'SET_CURRENT_TAB'; payload: 'all' | 'mySales' }
  | { type: 'SET_PRODUCTS'; payload: any[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'RESET_FILTERS' };

const initialState: MarketplaceState = {
  searchQuery: '',
  filters: {
    category: [],
    location: [],
    pricing: [],
    priceRange: [0, 1000],
    sortBy: 'relevance',
    rating: 0
  },
  currentTab: 'all',
  products: [],
  filteredProducts: [],
  loading: false
};

const marketplaceReducer = (state: MarketplaceState, action: MarketplaceAction): MarketplaceState => {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
        filteredProducts: filterProducts(state.products, action.payload, state.filters, state.currentTab)
      };
    
    case 'SET_FILTERS':
      return {
        ...state,
        filters: action.payload,
        filteredProducts: filterProducts(state.products, state.searchQuery, action.payload, state.currentTab)
      };
    
    case 'SET_CURRENT_TAB':
      return {
        ...state,
        currentTab: action.payload,
        filteredProducts: filterProducts(state.products, state.searchQuery, state.filters, action.payload)
      };
    
    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload,
        filteredProducts: filterProducts(action.payload, state.searchQuery, state.filters, state.currentTab)
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    
    case 'RESET_FILTERS':
      const resetFilters = {
        category: [],
        location: [],
        pricing: [],
        priceRange: [0, 1000] as [number, number],
        sortBy: 'relevance',
        rating: 0
      };
      return {
        ...state,
        filters: resetFilters,
        filteredProducts: filterProducts(state.products, state.searchQuery, resetFilters, state.currentTab)
      };
    
    default:
      return state;
  }
};

const filterProducts = (
  products: any[], 
  searchQuery: string, 
  filters: FilterOptions, 
  currentTab: 'all' | 'mySales'
) => {
  let filtered = [...products];

  // Filter by tab
  if (currentTab === 'mySales') {
    // Assuming products have a 'sellerId' or 'isOwned' property
    filtered = filtered.filter(product => product.isOwned || product.sellerId === 'currentUserId');
  }

  // Filter by search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(product =>
      product.name?.toLowerCase().includes(query) ||
      product.description?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query)
    );
  }

  // Filter by categories
  if (filters.category.length > 0) {
    filtered = filtered.filter(product =>
      filters.category.includes(product.category?.toLowerCase()) ||
      filters.category.some(cat => product.category?.toLowerCase().includes(cat))
    );
  }

  // Filter by location
  if (filters.location.length > 0) {
    filtered = filtered.filter(product =>
      filters.location.includes(product.location?.toLowerCase()) ||
      filters.location.some(loc => product.location?.toLowerCase().includes(loc))
    );
  }

  // Filter by pricing options
  if (filters.pricing.length > 0) {
    filtered = filtered.filter(product => {
      if (filters.pricing.includes('free') && (product.isFree || product.price === 0)) return true;
      if (filters.pricing.includes('low') && product.price > 0 && product.price <= 50) return true;
      if (filters.pricing.includes('high') && product.price > 100) return true;
      if (filters.pricing.includes('discounted') && product.isDiscounted) return true;
      return false;
    });
  }

  // Filter by price range
  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) {
    filtered = filtered.filter(product => {
      const price = product.isFree ? 0 : (product.price || 0);
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });
  }

  // Filter by rating
  if (filters.rating > 0) {
    filtered = filtered.filter(product => 
      (product.sellerRating || 0) >= filters.rating
    );
  }

  // Sort products
  switch (filters.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => {
        const priceA = a.isFree ? 0 : (a.price || 0);
        const priceB = b.isFree ? 0 : (b.price || 0);
        return priceA - priceB;
      });
      break;
    case 'price-high':
      filtered.sort((a, b) => {
        const priceA = a.isFree ? 0 : (a.price || 0);
        const priceB = b.isFree ? 0 : (b.price || 0);
        return priceB - priceA;
      });
      break;
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
      break;
    case 'rating':
      filtered.sort((a, b) => (b.sellerRating || 0) - (a.sellerRating || 0));
      break;
    case 'relevance':
    default:
      // Keep original order or implement relevance scoring
      break;
  }

  return filtered;
};

interface MarketplaceContextType {
  state: MarketplaceState;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: FilterOptions) => void;
  setCurrentTab: (tab: 'all' | 'mySales') => void;
  setProducts: (products: any[]) => void;
  setLoading: (loading: boolean) => void;
  resetFilters: () => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(marketplaceReducer, initialState);

  const contextValue: MarketplaceContextType = {
    state,
    setSearchQuery: (query: string) => dispatch({ type: 'SET_SEARCH_QUERY', payload: query }),
    setFilters: (filters: FilterOptions) => dispatch({ type: 'SET_FILTERS', payload: filters }),
    setCurrentTab: (tab: 'all' | 'mySales') => dispatch({ type: 'SET_CURRENT_TAB', payload: tab }),
    setProducts: (products: any[]) => dispatch({ type: 'SET_PRODUCTS', payload: products }),
    setLoading: (loading: boolean) => dispatch({ type: 'SET_LOADING', payload: loading }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' })
  };

  return (
    <MarketplaceContext.Provider value={contextValue}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};