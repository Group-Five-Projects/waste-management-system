'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'

export const ReportTabs = () => {
  const pathname = usePathname();

  const tabs = [
    { name: 'My Reports', href: '/report/my-reports' },
    { name: 'Rejected reports', href: '/report/my-reports/rejected' },
    { name: 'Accepted reports', href: '/report/my-reports/accepted' },
  ];
  
  return (
    <div className="flex space-x-6  bg-white px-4">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.name}
            href={tab.href}
            className={`py-3 text-sm font-medium whitespace-nowrap ${
              isActive
                ? 'text-gray-800 border-b-2 border-[#00A981]'
                : 'text-gray-400'
            }`}
          >
            {tab.name}
          </Link>
        );
      })}
    </div>
  );
};