
import React from 'react';
import { User, AppStatus } from '../types';

interface WriterDashboardProps {
  user: User | null;
  onStartTraining: () => void;
  onStartEvaluation: () => void;
}

const WriterDashboard: React.FC<WriterDashboardProps> = ({ user, onStartTraining, onStartEvaluation }) => {
  const isVerified = user?.status === AppStatus.VERIFIED;
  const progress = user?.progress || 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Hello, {user?.name}! 👋</h1>
        <p className="text-gray-500 mt-2">Welcome back. Here's what's happening with your profile.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Progress Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Onboarding Progress</h2>
              <p className="text-gray-500 text-sm mt-1">Complete your training to unlock the job feed.</p>
            </div>
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
              isVerified ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
            }`}>
              {isVerified ? 'VERIFIED WRITER' : 'TRAINEE'}
            </span>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-600 transition-all duration-1000" 
                    style={{ width: `${progress}%` }}
                  ></div>
               </div>
               <span className="font-bold text-gray-900">{Math.round(progress)}%</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Register', done: true },
                { label: 'Week 1', done: progress >= 50 },
                { label: 'Week 2', done: progress >= 100 },
                { label: 'Evaluation', done: isVerified },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                     step.done ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'
                   }`}>
                     {step.done ? (
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                     ) : idx + 1}
                   </div>
                   <span className={`text-xs font-semibold ${step.done ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {progress < 100 ? (
               <button 
                onClick={onStartTraining}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
               >
                 Continue Training
               </button>
            ) : !isVerified ? (
              <button 
                onClick={onStartEvaluation}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                Start Final Evaluation
              </button>
            ) : (
              <button className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100">
                You are all set!
              </button>
            )}
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h2>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                 <span className="text-gray-500 font-medium">Completed Lessons</span>
                 <span className="font-bold text-indigo-600">{user?.completedLessons.length || 0}/8</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                 <span className="text-gray-500 font-medium">Unlocked Jobs</span>
                 <span className="font-bold text-indigo-600">{isVerified ? '250+' : '0'}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                 <span className="text-gray-500 font-medium">Messages</span>
                 <span className="font-bold text-indigo-600">2 New</span>
              </div>
            </div>
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-400">Keep going! Verified writers earn an average of $65/hr.</p>
            </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
         <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Recommended Lessons</h3>
            <div className="space-y-4">
               {[1, 2].map(i => (
                 <div key={i} className="flex gap-4 items-center group cursor-pointer">
                    <div className="w-16 h-12 bg-gray-100 rounded-lg group-hover:bg-indigo-50 transition-colors"></div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm group-hover:text-indigo-600 transition-colors">Strategic Narrative for SaaS Brands</p>
                      <p className="text-xs text-gray-400">45 mins • Intermediate</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
         <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Upcoming Deadlines</h3>
            <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="w-12 h-12 bg-blue-50 text-indigo-600 rounded-full flex items-center justify-center mb-3">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <p className="text-gray-500 text-sm">No active jobs yet. Complete training to start applying.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default WriterDashboard;
