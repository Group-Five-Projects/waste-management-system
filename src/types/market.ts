export interface Product {
    id: string;
    name: string;
    category: 'electronics' | 'plastic' | 'organic' | 'clothing' | 'equipment';
    price: number;
    isFree: boolean;
    image: string;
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
    condition: string;
  }
  
  export interface SalesItem extends Product {
    earnings?: number;
    inquiries: number;
    lastActivity: string;
  }
  
  export interface ChatMessage {
    id: string;
    senderId: string;
    receiverId: string;
    message: string;
    timestamp: string;
    isRead: boolean;
    productId?: string;
  }
  
  export interface ProductInquiry {
    id: string;
    productId: string;
    buyerId: string;
    sellerId: string;
    message: string;
    status: 'pending' | 'responded' | 'closed';
    createdAt: string;
  }
  
  // API Response types
  export interface ProductsResponse {
    products: Product[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  }
  
  export interface UploadResponse {
    success: boolean;
    productId?: string;
    message: string;
    errors?: string[];
  }
  
  // Component Props
  export interface ProductCardProps {
    product: Product;
    onFavorite?: (productId: string) => void;
    onShare?: (product: Product) => void;
    isFavorited?: boolean;
  }
  
  export interface ProductGridProps {
    products?: Product[];
    loading?: boolean;
    onLoadMore?: () => void;
    hasMore?: boolean;
  }
  
  export interface FiltersSectionProps {
    onFiltersChange?: (filters: FilterState) => void;
    initialFilters?: Partial<FilterState>;
  }
  
  // Form validation
  export interface FormErrors {
    name?: string;
    category?: string;
    price?: string;
    description?: string;
    image?: string;
    location?: string;
  }