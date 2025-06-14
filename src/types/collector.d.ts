
  export interface Collector {
    id: string;
    name: string;
    location: string;
    rating: number;
    priceRange: string;
    workingDays: string;
    wasteType: string;
    avatarUrl: string;
  }
  
  export interface CollectorRequest {
    id: string;
    collectorId: string;
    collectorName: string;
    price: string;
    pickupDay: string;
    quantity: string;
    status: 'pending' | 'accepted' | 'rejected';
    rating: number;
    createdAt: Date;
    updatedAt: Date;
  }