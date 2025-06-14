'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export const CollectorProfile = () => {
  const router = useRouter();
  const handleSendRequest = () => {
    // Navigate to collector requests page
    router.push(`/collector/requests`)

  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b border-gray-100">
        <button 
          onClick={() => router.back()}
          className="mr-3"
        >
          <ArrowLeft/>
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Collector Request</h1>
      </div>

      {/* Profile Content */}
      <div className="px-4 py-8">
        {/* Avatar and Basic Info */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-teal-700 font-bold text-2xl">N</span>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Njoya Kum</h2>
          
          <div className="flex items-center text-gray-600 mb-4">
            <span className="text-sm">1000xaf - 5000xaf</span>
          </div>
          
          <div className="flex items-center">
            <span className="text-lg font-semibold text-gray-900 mr-2">4.8</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFC107">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
          </div>
        </div>

        {/* Trash Details Form */}
        <div className="space-y-6 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trash details</h3>
            <p className="text-sm text-gray-500 mb-4">Fill trash specification for Njoya to accept or reject</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Bags
                </label>
                <input
                  type="number"
                  defaultValue="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="3 bags"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day of pickup
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option value="wednesday">Wednesday</option>
                  <option value="tuesday">Tuesday</option>
                  <option value="saturday">Saturday</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount to pay
                </label>
                <input
                  type="number"
                  defaultValue="500"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Send Button */}
        <button 
          onClick={handleSendRequest}
          className="w-full bg-teal-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-teal-600 transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
};