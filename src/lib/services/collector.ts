import { Collector } from '@/types/collector';

// Define proper types for the request data
interface CollectionRequestData {
  collectorId: string;
  quantity: string;
  pickupDay: string;
  price: string;
  wasteType: string;
  notes?: string;
  userId: string;
}

interface RequestStatusUpdate {
  requestId: string;
  status: 'accepted' | 'rejected';
}

interface ApiResponse {
  success: boolean;
  message?: string;
  data?: unknown;
}

// Mock data - replace with actual API calls
const mockCollectors: Collector[] = [
  {
    id: 'collector-1',
    name: 'Njoya Kum',
    location: 'Malingo Junction',
    rating: 4.4,
    priceRange: '1000xaf - 5000xaf',
    workingDays: 'Mon - Sat',
    wasteType: 'Plastic, Metal',
    avatarUrl: '',
  },
  {
    id: 'collector-2',
    name: 'Esmerelda Ayuk',
    location: 'Bonduma',
    rating: 4.2,
    priceRange: '800xaf - 4000xaf',
    workingDays: 'Tue - Fri',
    wasteType: 'Plastic, Glass',
    avatarUrl: '',
  },
  {
    id: 'collector-3',
    name: 'Kimmy Vee',
    location: 'Mile 18',
    rating: 4.7,
    priceRange: '1200xaf - 6000xaf',
    workingDays: 'Mon - Sun',
    wasteType: 'All types',
    avatarUrl: '',
  },
];

export const fetchNearbyCollectors = async (): Promise<Collector[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockCollectors;
};

export const createCollectionRequest = async (
  requestData: CollectionRequestData
): Promise<ApiResponse> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real implementation, you would use the requestData
  console.log('Creating request with data:', requestData);
  
  return { 
    success: true,
    message: 'Request created successfully',
    data: {
      id: `req-${Date.now()}`,
      ...requestData,
      status: 'pending',
      createdAt: new Date(),
    }
  };
};

export const updateRequestStatus = async (
  { requestId, status }: RequestStatusUpdate
): Promise<ApiResponse> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real implementation, you would use both parameters
  console.log(`Updating request ${requestId} to status: ${status}`);
  
  return { 
    success: true,
    message: 'Request status updated successfully',
    data: {
      requestId,
      status,
      updatedAt: new Date(),
    }
  };
};