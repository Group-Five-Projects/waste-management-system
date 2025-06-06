'use client';

import React, { useState } from 'react';

export const SearchHeader = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b">
      <h1 className="text-xl font-bold text-gray-800 mb-4">Find Collector</h1>
      
      <div className="relative">
        <input
          type="text"
          placeholder="Search for a collector name, location"
          className="w-full py-2 px-4 pr-10 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="absolute right-3 top-2.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>
  );
};