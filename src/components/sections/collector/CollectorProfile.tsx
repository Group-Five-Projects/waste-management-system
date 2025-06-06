'use client';

import Image from 'next/image';
import Link from 'next/link';

export const CollectorProfile = () => {
  return (
    <div>
      <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
        <Link href="/collector" className="text-gray-500">
          <svg xmlns="http://www3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold text-gray-800">Collector profile</h1>
        <div className="w-5"></div> {/* Spacer for alignment */}
      </div>

      <div className="px-4 py-6">
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-4">
            <Image 
              src="/icons/collector-avatar.svg" 
              alt="Njoya Kum"
              width={80}
              height={80}
              className="rounded-full"
            />
            <div className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow">
              <div className="bg-teal-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                4.8
              </div>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">Njoya Kum</h2>
          <p className="text-gray-500">Location: Malingo</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-medium text-gray-800 mb-3">Working Information</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500">Price range</p>
              <p className="font-medium">1000xaf - 5000xaf</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Working days</p>
              <p className="font-medium">Tuesday, Wednesday, Saturday</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Waste type</p>
              <p className="font-medium">Organic only</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Quantity</p>
              <p className="font-medium">Small, medium, large</p>
            </div>
          </div>
        </div>

        <button className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium">
          Contact Collector
        </button>
      </div>
    </div>
  );
};