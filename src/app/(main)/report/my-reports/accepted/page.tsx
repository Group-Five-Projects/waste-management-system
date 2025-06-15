'use client';
import React, { useState, useEffect } from 'react';
import { ReportTabs } from '@/components/sections/report/ReportTabs';
import { ReportCard } from '@/components/sections/report/ReportCard';
import { Bell, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Report } from '@/types/report';

export default function AcceptedReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const mockAcceptedReports: Report[] = [
      {
        id: '4',
        photo: '/images/hero.jpg',
        location: 'Kitchen corners, Malingo',
        workingDays: 'Mon, Wed, Fri',
        description: 'Accepted dump site report with mixed waste types...',
        wasteType: ['Electronics', 'Plastic'],
        status: 'accepted',
        createdAt: new Date('2024-06-05'),
      },
    ];
    setReports(mockAcceptedReports);
  }, []);

  const handleReportClick = (report: Report) => {
    console.log('Clicked report:', report);
  };

  return (
    <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center space-x-3">
            <Link href="/report">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Report</h1>
          </div>
          <div className="relative">
            <Bell className="w-5 h-5 text-gray-700" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
          </div>
        </div>
        
        <ReportTabs />
      </div>

      <div className="px-4 py-4 space-y-4">
        {reports.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No accepted reports yet</p>
          </div>
        ) : (
          reports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              onClick={handleReportClick}
            />
          ))
        )}
      </div>
    </div>
  );
}