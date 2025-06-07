'use client';

import { ReportTabs } from '@/components/sections/report/ReportTabs';
import { EmptyReports } from '@/components/sections/report/EmptyReports';
import { ArrowLeft, Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ReportPage() {
  const router = useRouter();

  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-md mx-auto bg-white flex flex-col min-h-screen">
        
      
        <div className="px-4 py-4 sticky top-0 bg-white z-10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
             <button onClick={() => router.back()} aria-label="Go back">
                <ArrowLeft className="w-6 h-6 text-gray-800" />
             </button>
             <h1 className="text-xl font-semibold text-gray-800">Report</h1>
          </div>
          <button className="relative" aria-label="Notifications">
            <Bell className="w-6 h-6 text-gray-800 fill-black" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>
        </div>
        
      
        <ReportTabs />
        
        <EmptyReports />
        
      </div>
    </main>
  );
}