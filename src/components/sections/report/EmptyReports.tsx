import Link from 'next/link';

export const EmptyReports = () => {
  return (
    <div className="px-4 py-10 text-center">
      <div className="mx-auto mb-6 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-800 mb-1">You have no reports yet</h3>
      <p className="text-gray-500 mb-6">Create a report to help clean your community</p>
      <Link
        href="/report/create"
        className="inline-block px-6 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium"
      >
        Create report
      </Link>
    </div>
  );
};