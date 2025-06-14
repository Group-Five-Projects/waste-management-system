'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Collector, CollectorRequest, NewRequestFormData, RequestStatus, User } from '@/types/collector';
import { fetchNearbyCollectors } from '@/lib/services/collector';

interface CollectorContextType {
  collectors: Collector[];
  requests: CollectorRequest[];
  user: User | null;
  loading: boolean;
  error: string | null;
  fetchCollectors: () => Promise<void>;
  createRequest: (formData: NewRequestFormData) => Promise<void>;
  updateRequestStatus: (requestId: string, status: 'accepted' | 'rejected') => Promise<void>;
  filterRequests: (status: RequestStatus, userId?: string, collectorId?: string) => CollectorRequest[];
}

const CollectorContext = createContext<CollectorContextType | undefined>(undefined);

export const CollectorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collectors, setCollectors] = useState<Collector[]>([]);
  const [requests, setRequests] = useState<CollectorRequest[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock user data - replace with actual user from auth context
  useEffect(() => {
    setUser({
      id: 'user-1',
      name: 'John Doe',
      location: 'Malingo Junction',
      avatarUrl: '',
    });
  }, []);

  // Load initial data
  const fetchCollectors = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchNearbyCollectors();
      setCollectors(data);
      
      // Mock requests data - replace with API calls
      const mockRequests: CollectorRequest[] = [
        {
          id: 'req-1',
          userId: 'user-1',
          collectorId: 'collector-1',
          collectorName: 'Njoya Kum',
          price: '500xaf',
          pickupDay: 'Wednesday',
          quantity: '3 bags',
          status: 'accepted',
          rating: 4.4,
          createdAt: new Date('2023-06-01'),
          updatedAt: new Date('2023-06-02'),
          wasteType: 'Plastic',
        },
        {
          id: 'req-2',
          userId: 'user-1',
          collectorId: 'collector-2',
          collectorName: 'Esmerelda Ayuk',
          price: '700xaf',
          pickupDay: 'Tuesday',
          quantity: '5 bags',
          status: 'pending',
          rating: 4.2,
          createdAt: new Date('2023-06-03'),
          updatedAt: new Date('2023-06-03'),
          wasteType: 'Metal',
        },
        {
          id: 'req-3',
          userId: 'user-1',
          collectorId: 'collector-1',
          collectorName: 'Njoya Kum',
          price: '600xaf',
          pickupDay: 'Saturday',
          quantity: '4 bags',
          status: 'rejected',
          rating: 4.4,
          createdAt: new Date('2023-06-05'),
          updatedAt: new Date('2023-06-06'),
          wasteType: 'Paper',
        },
      ];
      setRequests(mockRequests);
    } catch (err) {
      setError('Failed to fetch collectors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCollectors();
  }, [fetchCollectors]);

  const createRequest = useCallback(async (formData: NewRequestFormData) => {
    if (!user) return;
    
    try {
      setLoading(true);
      // In a real app, this would be an API call
      const newRequest: CollectorRequest = {
        id: `req-${Date.now()}`,
        userId: user.id,
        collectorId: formData.collectorId,
        collectorName: collectors.find(c => c.id === formData.collectorId)?.name || 'Unknown Collector',
        price: formData.price,
        pickupDay: formData.pickupDay,
        quantity: formData.quantity,
        status: 'pending',
        rating: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        wasteType: formData.wasteType,
      };
      
      setRequests(prev => [...prev, newRequest]);
    } catch (err) {
      setError('Failed to create request');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user, collectors]);

  const updateRequestStatus = useCallback(async (requestId: string, status: 'accepted' | 'rejected') => {
    try {
      setLoading(true);
      setRequests(prev => 
        prev.map(req => 
          req.id === requestId 
            ? { ...req, status, updatedAt: new Date() } 
            : req
        )
      );
    } catch (err) {
      setError('Failed to update request status');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const filterRequests = useCallback(
    (status: RequestStatus, userId?: string, collectorId?: string) => {
      let filtered = [...requests];
      
      if (userId) {
        filtered = filtered.filter(req => req.userId === userId);
      }
      
      if (collectorId) {
        filtered = filtered.filter(req => req.collectorId === collectorId);
      }
      
      if (status !== 'all') {
        filtered = filtered.filter(req => req.status === status);
      }
      
      return filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    },
    [requests]
  );

  return (
    <CollectorContext.Provider
      value={{
        collectors,
        requests,
        user,
        loading,
        error,
        fetchCollectors,
        createRequest,
        updateRequestStatus,
        filterRequests,
      }}
    >
      {children}
    </CollectorContext.Provider>
  );
};

export const useCollector = () => {
  const context = useContext(CollectorContext);
  if (context === undefined) {
    throw new Error('useCollector must be used within a CollectorProvider');
  }
  return context;
};