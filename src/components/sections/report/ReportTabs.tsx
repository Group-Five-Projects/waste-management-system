'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ReportTabsProps {
  activeTab: 'all' | 'accepted' | 'rejected';
}

export const ReportTabs = ({ activeTab }: ReportTabsProps) => {
  const pathname = usePathname();
  
  return (
    <div className="flex border-b">
      <Link
        href="/report/my-reports"
        className={`flex-1 py-3 text-center text-sm font-medium ${
          pathname === '/report/my-reports' 
            ? 'text-teal-600 border-b-2 border-teal-600' 
            : 'text-gray-500'
        }`}
      >
        My Reports
      </Link>
      <Link
        href="/report/my-reports/accepted"
        className={`flex-1 py-3 text-center text-sm font-medium ${
          pathname === '/report/my-reports/accepted' 
            ? 'text-teal-600 border-b-2 border-teal-600' 
            : 'text-gray-500'
        }`}
      >
        Accepted
      </Link>
      <Link
        href="/report/my-reports/rejected"
        className={`flex-1 py-3 text-center text-sm font-medium ${
          pathname === '/report/my-reports/rejected' 
            ? 'text-teal-600 border-b-2 border-teal-600' 
            : 'text-gray-500'
        }`}
      >
        Rejected
      </Link>
    </div>
  );
};