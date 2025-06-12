// components/sections/report/ReportCard.tsx
import React from 'react';
import { MapPin } from 'lucide-react';
import Image from 'next/image';

type Report = {
  photo: string;
  location: string;
  workingDays: string;
  description: string;
  wasteType: string[];
  status: 'accepted' | 'rejected' | 'pending' | string;
};

type ReportCardProps = {
  report: Report;
  onClick: (report: Report) => void;
};

export const ReportCard: React.FC<ReportCardProps> = ({ report, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'text-green-600';
      case 'rejected':
        return 'text-red-600';
      default:
        return 'text-yellow-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'Accepted';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Pending';
    }
  };

  // Base64 encoded fallback SVG
  const fallbackImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yNSAzNUwyNS4wMDAxIDQ1TDM1IDM1SDQ1TDU1IDQ1VjM1SDQ1VjI1SDM1VjM1SDI1WiIgZmlsbD0iI0Q1RDdEQSIvPgo8L3N2Zz4K';

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onClick(report)}
    >
      <div className="flex space-x-4">
        {/* Report Image */}
        <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden relative">
          <Image
            src={report.photo || fallbackImage}
            alt="Dump site"
            fill
            className="object-cover"
            onError={(e) => {
              // Type assertion for TypeScript
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = fallbackImage;
            }}
            unoptimized={report.photo === fallbackImage} // Don't optimize the fallback SVG
          />
        </div>

        {/* Report Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center space-x-1 mb-1">
                <MapPin className="w-3 h-3 text-gray-400" />
                <span className="text-sm font-medium text-gray-900">{report.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">Working days</span>
                <span className="text-xs text-gray-700">{report.workingDays}</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-2">
            {report.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500">Waste type</span>
              <span className="text-xs text-gray-700">{report.wasteType.join(', ')}</span>
            </div>
            <span className={`text-xs font-medium ${getStatusColor(report.status)}`}>
              {getStatusText(report.status)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};