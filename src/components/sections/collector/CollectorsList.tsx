'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchNearbyCollectors } from '@/lib/services/collector';
import { Collector } from '@/types/collector';

export const CollectorsList = () => {
  const [collectors, setCollectors] = useState<Collector[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCollectors = async () => {
      try {
        const data = await fetchNearbyCollectors();
        
        // Instead of duplicating with the same IDs, create new objects with unique IDs
        const duplicatedData = data.map((collector, index) => ({
          ...collector,
          id: `duplicate-${collector.id}-${index}` // Create a new unique ID for duplicated items
        }));
        
        setCollectors([...data, ...duplicatedData]); // Now each collector has a unique ID
      } catch (error) {
        console.error('Failed to fetch collectors:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCollectors();
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-4 space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={`skeleton-${i}`} className="bg-white p-4 rounded-lg border border-gray-100 flex">
            <div className="mr-4 h-12 w-12 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-4 bg-gray-200 rounded w-8"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              <div className="grid grid-cols-3 gap-4 mt-3">
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="px-4 py-4 bg-gray-50 min-h-screen">
      <h2 className="text-base font-medium text-gray-600 mb-4">Collectors around your Area</h2>
      
      <div className="space-y-4">
        {collectors.map((collector) => (
          <Link 
            key={collector.id}
            href={`/collector/${collector.id.toString().replace('duplicate-', '').split('-')[0]}`}
            className="block bg-white p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow"
          >
            <div className="flex">
              {/* Avatar with colored background and initial */}
              <div className="mr-4 flex-shrink-0">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-teal-500 font-semibold text-lg">
                    {collector.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              
              {/* Collector Info */}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1 border-b-1 border-gray-300">
                  <h3 className="font-semibold text-gray-900 text-base">{collector.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">{collector.location}</p>
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900 mr-1">{collector.rating}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Info Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Price range</p>
                    <p className="text-sm font-medium text-gray-900">{collector.priceRange}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Working days</p>
                    <p className="text-sm font-medium text-gray-900">{collector.workingDays}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Waste type</p>
                    <p className="text-sm font-medium text-gray-900">{collector.wasteType}</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};