'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const CollectorProfile = () => {
  const router = useRouter();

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
        <h1 className="text-xl font-semibold text-gray-900">Collector profile</h1>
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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
              <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.3639 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span className="text-sm">Location • Malingo</span>
          </div>
          
          <div className="flex items-center">
            <span className="text-lg font-semibold text-gray-900 mr-2">4.8</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <button className="flex-1 bg-teal-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-teal-600 transition-colors">
            Call
          </button>
          <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            Message
          </button>
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Details</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Price range</p>
                <p className="font-medium text-gray-900">1000xaf - 5000xaf</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Working days</p>
                <p className="font-medium text-gray-900">Tue, Wed, Sat</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Waste type</p>
                <p className="font-medium text-gray-900">Organic only</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Experience</p>
                <p className="font-medium text-gray-900">3+ years</p>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
            <p className="text-gray-600 leading-relaxed">
              Professional waste collector with over 3 years of experience in organic waste management. 
              Committed to environmental sustainability and providing reliable collection services to the community.
            </p>
          </div>

          {/* Reviews Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Reviews (12)</h3>
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-700 font-medium text-sm">A</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Alice M.</p>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">Very reliable and professional. Always on time and handles waste carefully.</p>
              </div>
              
              <div className="border-b border-gray-100 pb-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-700 font-medium text-sm">J</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">John D.</p>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">Excellent service! Great communication and fair pricing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};