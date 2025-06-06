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
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Find more collectors</h2>
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm flex">
              <div className="mr-3 h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-8"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-8 bg-gray-200 rounded"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Find more collectors</h2>
        <Link href="/collector" className="text-teal-600 text-sm font-medium">
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {collectors.map((collector) => (
          <div key={collector.id} className="bg-white p-4 rounded-xl shadow-sm flex">
            <div className="mr-3">
              <Image 
                src={collector.avatarUrl} 
                alt={collector.name}
                width={40}
                height={40}
                className="rounded-full"
              />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-medium text-gray-800">{collector.name}</h3>
                <div className="flex items-center">
                  <Image 
                    src="/icons/star.svg" 
                    alt="Rating"
                    width={12}
                    height={12}
                    className="mr-1"
                  />
                  <span className="text-xs">{collector.rating}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-1">{collector.location}</p>
              
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="text-xs">
                  <p className="text-gray-500">Price range</p>
                  <p className="font-medium">{collector.priceRange}</p>
                </div>
                <div className="text-xs">
                  <p className="text-gray-500">Working days</p>
                  <p className="font-medium">{collector.workingDays}</p>
                </div>
                <div className="text-xs">
                  <p className="text-gray-500">Waste type</p>
                  <p className="font-medium">{collector.wasteType}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};