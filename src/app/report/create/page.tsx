'use client';

import { useState } from 'react';
import { ReportForm } from '@/components/sections/report/ReportForm';
import Link from 'next/link';

export default function CreateReportPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  return (
    <main className="pb-20">
      <div className="max-w-md mx-auto">
        <div className="px-4 py-4 sticky top-0 bg-white z-10 border-b flex justify-between items-center">
          <button className="text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Create report</h1>
          <Link href="/report" className="text-teal-600 text-sm font-medium">
            View reports
          </Link>
        </div>

        <div className="px-4 py-4">
          <div className="flex mb-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
                    i < step ? 'bg-teal-100 text-teal-600' : 
                    i === step ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {i}
                </div>
                <div
                  className={`h-1 w-full ${
                    i < step ? 'bg-teal-600' : 'bg-gray-200'
                  }`}
                ></div>
              </div>
            ))}
          </div>

          <ReportForm step={step} setStep={setStep} />
        </div>
      </div>
      
    </main>
  );
}