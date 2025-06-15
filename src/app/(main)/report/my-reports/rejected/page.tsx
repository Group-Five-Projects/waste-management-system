'use client';
import React, { useState, useEffect } from 'react';
import { ReportTabs } from '@/components/sections/report/ReportTabs';
import { ReportCard } from '@/components/sections/report/ReportCard';
import { Bell, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type Report = {
  id: string;
  photo: string;
  location: string;
  workingDays: string;
  description: string;
  wasteType: string[];
  status: 'accepted' | 'rejected' | 'pending';
  createdAt: Date;
};

export default function RejectedReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    // Mock rejected reports data
    const mockRejectedReports: Report[] = [
      {
        id: '6',
        photo: '/images/hero.jpg',
        location: 'Old Market, Malingo',
        workingDays: 'Tue, Thu, Sat',
        description: 'This report was rejected due to insufficient information...',
        wasteType: ['Mixed'],
        status: 'rejected',
        createdAt: new Date('2024-06-01'),
      },
    ];
    setReports(mockRejectedReports);
  }, []);

  const handleReportClick = (report: Report) => {
    // Handle report click
    console.log('Clicked rejected report:', report);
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

      {/* Rejected Reports List */}
      <div className="px-4 py-4 space-y-4">
        {reports.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium">No rejected reports</p>
            <p className="text-gray-400 text-sm mt-1">Your rejected reports will appear here</p>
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