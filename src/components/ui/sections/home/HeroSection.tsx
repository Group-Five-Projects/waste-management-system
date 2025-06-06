'use client';

import React from 'react';
import Image from 'next/image';

export const HeroSection = () => {
  return (
    <section className="px-4 py-6 bg-teal-50 rounded-2xl mx-4 my-4">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Hello, neighbour!!</h1>
        <p className="text-gray-600 mb-4">Book collectors around your area</p>
        
        <div className="flex justify-between w-full mb-6">
          <div className="text-center">
            <Image 
              src="/icons/report-icon.svg" 
              alt="Report" 
              width={40} 
              height={40} 
              className="mx-auto mb-1"
            />
            <span className="text-xs">Report a dump</span>
          </div>
          <div className="text-center">
            <Image 
              src="/icons/collector-icon.svg" 
              alt="Find collector" 
              width={40} 
              height={40} 
              className="mx-auto mb-1"
            />
            <span className="text-xs">Find a trash collector</span>
          </div>
          <div className="text-center">
            <Image 
              src="/icons/market-icon.svg" 
              alt="Sell items" 
              width={40} 
              height={40} 
              className="mx-auto mb-1"
            />
            <span className="text-xs">Sell Items for cash</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm w-full">
          <h2 className="font-semibold text-gray-800 mb-1">Molyko</h2>
          <p className="text-sm text-gray-600 mb-2">
            We are on a mission to empower a clean and rich community
          </p>
          <p className="text-sm text-gray-600">
            With us get empowered while you keep your surroundings clean
          </p>
        </div>
      </div>
    </section>
  );
};