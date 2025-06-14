'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useCollector } from '@/lib/contexts/CollectorContext';
import { RequestStatus } from '@/types/collector';

export const CollectorRequests = () => {
  const router = useRouter();
  const { requests, user, updateRequestStatus, filterRequests, loading } = useCollector();
  const [activeTab, setActiveTab] = useState<RequestStatus>('all');

  // For collectors, we want to see requests assigned to them
  // For users, we want to see requests they created
  // This is simplified - in a real app you'd have proper user role detection
  const isCollector = false; // Replace with actual role check
  
  const filteredRequests = isCollector 
    ? filterRequests(activeTab, undefined, user?.id)
    : filterRequests(activeTab, user?.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const handleStatusUpdate = async (requestId: string, status: 'accepted' | 'rejected') => {
    await updateRequestStatus(requestId, status);
  };

  if (loading && !requests.length) {
    return (
      <div className="bg-white min-h-screen">
        <div className="flex items-center px-4 py-4 border-b border-gray-100">
          <button onClick={() => router.back()} className="mr-3">
            <ArrowLeft />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Collector request</h1>
        </div>
        <div className="p-4">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="flex items-center px-4 py-4 border-b border-gray-100">
        <button 
          onClick={() => router.back()}
          className="mr-3"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">Collector request</h1>
      </div>

      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-3 px-4 text-sm font-medium text-center border-b-2 ${
            activeTab === 'all'
              ? 'border-teal-500 text-teal-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab('accepted')}
          className={`flex-1 py-3 px-4 text-sm font-medium text-center border-b-2 ${
            activeTab === 'accepted'
              ? 'border-teal-500 text-teal-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Accepted request
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`flex-1 py-3 px-4 text-sm font-medium text-center border-b-2 ${
            activeTab === 'rejected'
              ? 'border-teal-500 text-teal-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Rejected requests
        </button>
      </div>

      <div className="px-4 py-4">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div key={request.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-teal-700 font-bold text-sm">
                        {request.collectorName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{request.collectorName}</h3>
                      <p className="text-sm text-gray-500">{request.wasteType || 'General Waste'}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900 mr-1">
                      {request.rating.toFixed(1)}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFC107">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Price</p>
                    <p className="text-sm font-medium">{request.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Pickup day</p>
                    <p className="text-sm font-medium">{request.pickupDay}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Quantity</p>
                    <p className="text-sm font-medium">{request.quantity}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                  
                  {isCollector && request.status === 'pending' && (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleStatusUpdate(request.id, 'accepted')}
                        className="text-green-600 text-sm font-medium hover:text-green-700"
                      >
                        Accept
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(request.id, 'rejected')}
                        className="text-red-600 text-sm font-medium hover:text-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  
                  {!isCollector && request.status === 'accepted' && (
                    <button className="text-teal-600 text-sm font-medium hover:text-teal-700">
                      View Details
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};