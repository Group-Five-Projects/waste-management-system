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

export interface User {
  id: string;
  name: string;
  location: string;
  avatarUrl: string;
}

export interface CollectorRequest {
  id: string;
  userId: string;
  collectorId: string | null;
  collectorName: string;
  price: string;
  pickupDay: string;
  quantity: string;
  status: 'pending' | 'accepted' | 'rejected';
  rating: number;
  createdAt: Date;
  updatedAt: Date;
  wasteType?: string;
  notes?: string;
}

export type RequestStatus = 'all' | 'pending' | 'accepted' | 'rejected';

export interface NewRequestFormData {
  collectorId: string;
  quantity: string;
  pickupDay: string;
  price: string;
  wasteType: string;
  notes?: string;
}