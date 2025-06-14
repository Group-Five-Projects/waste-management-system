// contexts/ReportsContext.tsx
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Report } from '@/types/report';

interface ReportsContextType {
  reports: Report[];
  addReport: (report: Omit<Report, 'id' | 'createdAt'>) => void;
  getReportsByStatus: (status?: Report['status']) => Report[];
  hasReports: boolean;
}

const ReportsContext = createContext<ReportsContextType | undefined>(undefined);

export const useReports = (): ReportsContextType => {
  const context = useContext(ReportsContext);
  if (!context) {
    throw new Error('useReports must be used within a ReportsProvider');
  }
  return context;
};

interface ReportsProviderProps {
  children: ReactNode;
}

export const ReportsProvider: React.FC<ReportsProviderProps> = ({ children }) => {
  const [reports, setReports] = useState<Report[]>([]);

  const addReport = (reportData: Omit<Report, 'id' | 'createdAt'>) => {
    const newReport: Report = {
      ...reportData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setReports(prev => [newReport, ...prev]);
  };

  const getReportsByStatus = (status?: Report['status']) => {
    if (!status) return reports;
    return reports.filter(report => report.status === status);
  };

  const hasReports = reports.length > 0;

  const value = {
    reports,
    addReport,
    getReportsByStatus,
    hasReports,
  };

  return (
    <ReportsContext.Provider value={value}>
      {children}
    </ReportsContext.Provider>
  );
};