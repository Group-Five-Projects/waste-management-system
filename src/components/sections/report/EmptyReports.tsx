'use client';

import React from 'react';
import Link from 'next/link';

// EmptyReports Component
export const EmptyReports = () => {
  return (
    <div className="flex flex-col items-center justify-center flex-grow pt-20 text-center">
      <p className="text-gray-500 mb-6">
        You have no reports yet create a report
      </p>
      <Link
        href="/report/create"
        className="inline-block px-12 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium"
      >
        Create report
      </Link>
    </div>
  );
};