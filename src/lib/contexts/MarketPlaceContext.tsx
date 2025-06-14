'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  fetchFeaturedProducts, 
  fetchFilteredProducts, 
  fetchProductById, 
  fetchUserListings, 
  createListing as createListingService 
} from '@/lib/services/marketplace';
import { Product, FilterState} from '@/types/marketplace';

interface MarketplaceContextType {
  products: Product[];
  userListings: Product[];
  featuredProducts: Product[];
  filters: FilterState;
  loading: boolean;
  loadingUserListings: boolean;
  setFilters: (filters: FilterState) => void;
  resetFilters: () => void;
  getProductById: (id: string) => Promise<Product | null>;
  createListing: (formData: FormData) => Promise<{ success: boolean; product?: Product }>;
  refreshProducts: () => Promise<void>;
  refreshUserListings: () => Promise<void>;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [userListings, setUserListings] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [filters, setFiltersState] = useState<FilterState>({
    search: '',
    categories: [],
    locations: [],
    pricing: ''
  });
  const [loading, setLoading] = useState(true);
  const [loadingUserListings, setLoadingUserListings] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchFilteredProducts(filters);
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadUserListings = useCallback(async () => {
    setLoadingUserListings(true);
    try {
      const userId = 'current-user';
      const listings = await fetchUserListings(userId);
      setUserListings(listings);
    } catch (error) {
      console.error('Failed to fetch user listings:', error);
    } finally {
      setLoadingUserListings(false);
    }
  }, []);

  const loadFeaturedProducts = useCallback(async () => {
    try {
      const featured = await fetchFeaturedProducts();
      setFeaturedProducts(featured);
    } catch (error) {
      console.error('Failed to fetch featured products:', error);
    }
  }, []);

  const setFilters = useCallback((newFilters: FilterState) => {
    setFiltersState(newFilters);
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState({
      search: '',
      categories: [],
      locations: [],
      pricing: ''
    });
  }, []);

  const getProductById = useCallback(async (id: string): Promise<Product | null> => {
    try {
      return await fetchProductById(id);
    } catch (error) {
      console.error('Failed to fetch product:', error);
      return null;
    }
  }, []);

  const createListing = useCallback(async (formData: FormData): Promise<{ success: boolean; product?: Product }> => {
    try {
      // First create a preview product for immediate UI update
      const previewProduct: Product = {
        id: `preview-${Date.now()}`,
        name: formData.get('name') as string,
        category: formData.get('category') as string,
        price: formData.get('isFree') === 'true' ? 0 : Number(formData.get('price')),
        isFree: formData.get('isFree') === 'true',
        imageUrl: formData.get('image') ? URL.createObjectURL(formData.get('image') as File) : '/placeholder-product.png',
        description: formData.get('description') as string,
        location: formData.get('location') as string,
        condition: 'new',
        seller: {
          id: 'current-user',
          name: 'You',
          avatar: '',
          rating: 5,
          responseTime: '1 hour',
          totalSales: userListings.length + 1,
          joinedDate: new Date().toISOString(),
          isVerified: true
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'pending',
        views: 0,
        favoriteCount: 0
      };

      // Add preview product immediately
      setProducts(prev => [previewProduct, ...prev]);
      setUserListings(prev => [previewProduct, ...prev]);

      // Then call the actual service
      const result = await createListingService(formData);
      
      if (result.success) {
        // Replace preview with actual product when API responds
        const actualProduct: Product = {
          ...previewProduct,
          id: result.id || `prod-${Date.now()}`,
          status: 'active'
        };
        
        setProducts(prev => prev.map(p => p.id === previewProduct.id ? actualProduct : p));
        setUserListings(prev => prev.map(p => p.id === previewProduct.id ? actualProduct : p));
        
        return { success: true, product: actualProduct };
      } else {
        // Remove preview if creation failed
        setProducts(prev => prev.filter(p => p.id !== previewProduct.id));
        setUserListings(prev => prev.filter(p => p.id !== previewProduct.id));
        return { success: false };
      }
    } catch (error) {
      console.error('Error creating listing:', error);
      return { success: false };
    }
  }, [userListings.length]);

  const refreshProducts = useCallback(async () => {
    await loadProducts();
  }, [loadProducts]);

  const refreshUserListings = useCallback(async () => {
    await loadUserListings();
  }, [loadUserListings]);

  useEffect(() => {
    loadProducts();
    loadFeaturedProducts();
  }, [loadProducts, loadFeaturedProducts]);

  useEffect(() => {
    loadUserListings();
  }, [loadUserListings]);

  return (
    <MarketplaceContext.Provider
      value={{
        products,
        userListings,
        featuredProducts,
        filters,
        loading,
        loadingUserListings,
        setFilters,
        resetFilters,
        getProductById,
        createListing,
        refreshProducts,
        refreshUserListings
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = (): MarketplaceContextType => {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};