'use client';

import Image from 'next/image';
import Link from 'next/link';

export const ProductDetail = () => {
  return (
    <div>
      <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
        <Link href="/market" className="text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold text-gray-800">Product Detail</h1>
        <div className="w-5"></div> {/* Spacer for alignment */}
      </div>

      <div className="px-4 py-4">
        <div className="bg-gray-100 h-64 rounded-lg mb-4 flex items-center justify-center">
          <Image 
            src="/images/products/1.jpg" 
            alt="Pressing Iron"
            width={160}
            height={160}
            className="object-contain"
          />
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Pressing Iron</h2>
          <div className="flex items-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm text-gray-500">Malingo</span>
          </div>
          <div className="flex items-center mb-4">
            <div className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded mr-2">Available</div>
            <span className="text-sm text-gray-500">Shoply. Organic.</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">1000 xaf</p>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
          <p className="text-sm text-gray-600">
            You might want to add other things you know about this dump, like its duration and effects in the area
          </p>
        </div>

        <button className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium">
          Buy from vendor
        </button>
      </div>
    </div>
  );
};