
import React from 'react';
import { User, Lesson } from '../types';
import { TRAINING_LESSONS } from '../constants';

interface TrainingPageProps {
  user: User | null;
  onCompleteLesson: (id: string) => void;
}

const TrainingPage: React.FC<TrainingPageProps> = ({ user, onCompleteLesson }) => {
  const isCompleted = (id: string) => user?.completedLessons.includes(id);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="bg-indigo-600 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-100">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold mb-2">Exclusive WhatsApp Group</h2>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Your cohort is now active! Join the group to interact with your mentor and receive daily writing drills. All assignments must be submitted here for review.
          </p>
        </div>
        <a 
          href="https://wa.me/group/example" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-50 transition-all whitespace-nowrap shadow-lg"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Join Group
        </a>
      </div>

      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Training Modules</h1>
          <p className="text-gray-500 mt-2">Access your lessons and track your certification path.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider">Progress</p>
          <p className="text-2xl font-bold text-gray-900">{user?.completedLessons.length} / 8 <span className="text-gray-300">Lessons</span></p>
        </div>
      </header>

      <div className="space-y-12">
        {[1, 2].map((week) => (
          <div key={week} className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
               <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-sm">W{week}</span>
               Week {week}: {week === 1 ? 'Foundations' : 'Strategy'}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {TRAINING_LESSONS.filter(l => l.week === week).map((lesson) => {
                const done = isCompleted(lesson.id);
                const unlocked = lesson.week === 1 || (user?.progress || 0) >= 50;

                return (
                  <div 
                    key={lesson.id} 
                    className={`bg-white rounded-3xl p-6 border border-gray-100 shadow-sm transition-all ${
                      !unlocked ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold text-indigo-500 tracking-widest uppercase">{lesson.duration}</span>
                      {done && <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">DONE</span>}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{lesson.title}</h3>
                    <p className="text-gray-500 text-sm mb-6 leading-relaxed">{lesson.description}</p>
                    
                    <button 
                      onClick={() => unlocked && !done && onCompleteLesson(lesson.id)}
                      disabled={!unlocked || done}
                      className={`w-full py-3 rounded-xl font-bold transition-all ${
                        done 
                          ? 'bg-gray-100 text-gray-400' 
                          : unlocked 
                            ? 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white' 
                            : 'bg-gray-50 text-gray-400'
                      }`}
                    >
                      {done ? 'Completed' : unlocked ? 'Start Lesson' : 'Locked'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingPage;
