
import React, { useState } from 'react';
import { MOCK_JOBS } from '../constants';
import { Job } from '../types';

interface JobFeedProps {
  isVerified: boolean;
  onApplyAttempt: () => void;
}

const JobFeed: React.FC<JobFeedProps> = ({ isVerified, onApplyAttempt }) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const handleApplyClick = (job: Job) => {
    if (!isVerified) {
      onApplyAttempt();
    } else {
      setSelectedJob(job);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Remote Writing Jobs</h1>
          <p className="text-gray-500 mt-2">
            {isVerified 
              ? "Exclusive high-paying contracts for verified writers." 
              : "Verify your account to apply for these premium remote roles."}
          </p>
        </div>
        {!isVerified && (
          <div className="bg-orange-50 border border-orange-100 px-4 py-2 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-orange-700">Verification Required to Apply</span>
          </div>
        )}
      </header>

      <div className="grid lg:grid-cols-1 gap-6">
        {MOCK_JOBS.map((job) => (
          <div key={job.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all group relative">
            {!isVerified && (
              <div className="absolute top-4 right-4">
                <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Verified Only
                </span>
              </div>
            )}
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-widest">{job.niche}</span>
                  <span className="text-xs text-gray-400 font-medium">{job.postedAt}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2">{job.title}</h2>
                <p className="text-gray-500 font-medium mb-6">{job.company}</p>
                <p className="text-gray-600 line-clamp-2 leading-relaxed mb-6">{job.description}</p>
                
                <div className="flex flex-wrap gap-6 border-t border-gray-50 pt-6">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="font-bold text-gray-900">{job.budget}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    <span className="text-gray-600 font-medium">{job.wordCount} words</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-3 justify-center min-w-[160px]">
                <button 
                  onClick={() => handleApplyClick(job)}
                  className={`w-full py-3 rounded-xl font-bold transition-all shadow-lg ${
                    isVerified 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' 
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 shadow-transparent'
                  }`}
                >
                  {isVerified ? 'Apply Now' : 'Get Verified to Apply'}
                </button>
                <button className="w-full bg-white text-gray-600 border border-gray-200 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all">
                  Save Job
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
           <div className="bg-white w-full max-w-2xl rounded-3xl p-10 shadow-2xl relative overflow-auto max-h-[90vh]">
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <span className="text-xs font-bold text-indigo-600 mb-2 block">{selectedJob.niche}</span>
              <h2 className="text-3xl font-bold mb-4">{selectedJob.title}</h2>
              <p className="text-gray-500 font-bold mb-8">{selectedJob.company}</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Job Description</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedJob.description}</p>
                </div>
                
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <h3 className="font-bold text-gray-900 mb-4">Submit Proposal</h3>
                  <textarea 
                    className="w-full h-32 p-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
                    placeholder="Why are you the best fit for this role?"
                  />
                  <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">
                    Send Proposal
                  </button>
                </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default JobFeed;
