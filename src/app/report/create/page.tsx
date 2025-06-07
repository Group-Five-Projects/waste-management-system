'use client';

import { useState } from 'react';
import ReportForm from '@/components/sections/report/ReportForm';
import Link from 'next/link';

export default function CreateReportPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  return (
    <main className="pb-20">
      
          <ReportForm step={step} setStep={setStep} />
      
      
    </main>
  );
}