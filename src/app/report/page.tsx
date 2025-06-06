import { ReportTabs } from '@/components/sections/report/ReportTabs';
import { EmptyReports } from '@/components/sections/report/EmptyReports';

export default function ReportPage() {
  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b">
          <h1 className="text-xl font-bold text-gray-800">Report</h1>
        </div>
        
        <ReportTabs activeTab="all" />
        <EmptyReports />
      </div>
      
    
    </main>
  );
}