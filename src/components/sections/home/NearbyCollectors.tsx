'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchNearbyCollectors } from '@/lib/services/collector';
import { Collector } from '@/types/collector';

export const NearbyCollectors = () => {
  const [collectors, setCollectors] = useState<Collector[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCollectors = async () => {
      try {
        const data = await fetchNearbyCollectors();
        setCollectors(data);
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
      <section className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Book collectors around your area</h2>
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start">
              <div className="mr-4 h-12 w-12 bg-gray-200 rounded-full animate-pulse flex-shrink-0"></div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-24"></div>
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-6"></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                    <div className="h-4 bg-gray-200 rounded w-18"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Book collectors around your area</h2>
      </div>

      <div className="space-y-4">
        {collectors.map((collector) => (
          <div key={collector.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start">
            {/* Avatar with green circle and white letter */}
            <div className="mr-4 flex-shrink-0">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-[#00A884] font-bold text-lg">
                  {collector.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="flex-1">
              {/* Header with name, location and rating */}
              <div className="flex justify-between items-start mb-3 border-b-1 border-gray-300">
      
                  <div className="grid grid-cols-2 gap-1">
                  <h3 className="font-semibold text-gray-900 text-base">{collector.name}</h3>
                  <p className="text-xs mt-1 text-gray-500">{collector.location}</p>
                  </div>
                
                <div className="flex items-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mr-1">
                    <path d="M8 1L10.09 5.26L15 6L11.5 9.74L12.18 15L8 12.77L3.82 15L4.5 9.74L1 6L5.91 5.26L8 1Z" fill="#FFA500"/>
                  </svg>
                  <span className="text-sm font-medium text-gray-900">{collector.rating}</span>
                </div>
              </div>
              
              {/* Three column grid for details */}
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
        ))}
      </div>

      {/* Find more collectors button */}
      <div className=" flex items-end justify-end mt-6">
        <Link 
          href="/collector" 
          className="w-64 bg-[#00A884] hover:bg-[#00A884] text-white font-medium py-3 px-4 rounded-full text-center block transition-colors duration-200"
        >
          Find more collectors
        </Link>
      </div>
    </section>
  );
};