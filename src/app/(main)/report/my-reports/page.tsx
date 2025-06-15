// app/report/my-reports/page.tsx
'use client';

import React, { useState } from 'react';
import { ReportTabs } from '@/components/sections/report/ReportTabs';
import { ReportCard } from '@/components/sections/report/ReportCard';
import { Bell, ArrowLeft, Plus } from 'lucide-react';
import Link from 'next/link';
import { useReports } from '@/lib/contexts/ReportContext';
import { Report } from '@/types/report';

export default function MyReportsPage() {
  const { reports } = useReports();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const handleReportClick = (report: Report) => {
    setSelectedReport(report);
  };

  const closeReportView = () => {
    setSelectedReport(null);
  };

  if (selectedReport) {
    return (
      <ReportDetailView 
        report={selectedReport} 
        onClose={closeReportView} 
      />
    );
  }

  return (
    <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center space-x-3">
            <Link href="/report">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Report</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/report/create"
              className="flex items-center space-x-1 px-3 py-1 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </Link>
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-700" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
        
        <ReportTabs />
      </div>

      <div className="px-4 py-4 space-y-4">
        {reports.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No reports found</p>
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

// Keep your existing ReportDetailView component...

// Report Detail View Component
interface ReportDetailViewProps {
  report: Report;
  onClose: () => void;
}

const ReportDetailView: React.FC<ReportDetailViewProps> = ({ report, onClose }) => {
  const wasteTypes = [
    { name: 'Electronics', selected: report.wasteType.includes('Electronics') },
    { name: 'Plastic', selected: report.wasteType.includes('Plastic') },
    { name: 'Organic', selected: report.wasteType.includes('Organic') },
  ];

  return (
    <div className="max-w-sm mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b">
        <div className="flex items-center space-x-3">
          <button onClick={onClose}>
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">View Report</h1>
        </div>
        <button 
          onClick={onClose}
          className="text-teal-500 font-medium"
        >
          Close
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Photo */}
        <div>
          <h3 className="text-base font-medium text-gray-900 mb-3">
            Photo of dump site
          </h3>
          <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={report.photo}
              alt="Dump site"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-base font-medium text-gray-900 mb-2">Location</h3>
          <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">{report.location}</span>
          </div>
        </div>

        {/* Waste Type */}
        <div>
          <h3 className="text-base font-medium text-gray-900 mb-3">Waste type</h3>
          <div className="space-y-3">
            {wasteTypes.map((type) => (
              <div
                key={type.name}
                className={`flex items-center space-x-3 p-3 rounded-lg border ${
                  type.selected
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    type.selected
                      ? 'border-teal-500 bg-teal-500'
                      : 'border-gray-300'
                  }`}
                >
                  {type.selected && (
                    <div className="w-full h-full rounded-full bg-white scale-50"></div>
                  )}
                </div>
                <span className="text-gray-700">{type.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-base font-medium text-gray-900 mb-2">Description</h3>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-gray-700 text-sm leading-relaxed">
              {report.description}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};