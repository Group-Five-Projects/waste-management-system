// app/report/page.tsx
"use client";

import { ReportTabs } from "@/components/sections/report/ReportTabs";
import { EmptyReports } from "@/components/sections/report/EmptyReports";
import { ReportCard } from "@/components/sections/report/ReportCard";
import { ArrowLeft, Bell, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useReports } from "@/lib/contexts/ReportContext";
import { Report } from "@/types/report";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/lib/contexts/AuthContext";

export default function ReportPage() {
  const router = useRouter();
  const { hasReports, reports } = useReports();
  const { user } = useAuth();

  const handleGoBack = () => {
    router.back();
  };

  const handleReportClick = (report: Report) => {
    console.log("Clicked report:", report);
  };

  return (
    <ProtectedRoute>
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-md mx-auto bg-white flex flex-col min-h-screen">
          <div className="px-4 py-4 sticky top-0 bg-white z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={handleGoBack} aria-label="Go back">
                <ArrowLeft className="w-6 h-6 text-gray-800" />
              </button>
              <h1 className="text-xl font-semibold text-gray-800">Report</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium">{user?.name}</span>
              <button className="relative" aria-label="Notifications">
                <Bell className="w-6 h-6 text-zinc-800 fill-black" />
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
              </button>
            </div>
          </div>

          {hasReports && <ReportTabs />}

          {!hasReports ? (
            <EmptyReports />
          ) : (
            <div className="flex-1 px-4 py-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  My Reports
                </h2>
                <Link
                  href="/report/create"
                  className="flex items-center space-x-2 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create</span>
                </Link>
              </div>

              <div className="space-y-4">
                {reports.map((report) => (
                  <ReportCard
                    key={report.id}
                    report={report}
                    onClick={handleReportClick}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
