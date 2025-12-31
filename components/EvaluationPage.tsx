
import React, { useState } from 'react';
import { evaluateWriting } from '../services/gemini';

interface EvaluationPageProps {
  onPass: () => void;
  onBack: () => void;
}

const EvaluationPage: React.FC<EvaluationPageProps> = ({ onPass, onBack }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; feedback: string; passed: boolean } | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    const evaluation = await evaluateWriting(text);
    setResult(evaluation);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in zoom-in-95 duration-500">
      {!result ? (
        <div className="space-y-8">
          <header className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Final Verification Test</h1>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">
              This is the final step. Your response will be evaluated for professional quality, tone, and strategic clarity.
            </p>
          </header>

          <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-xl shadow-indigo-50/50">
            <div className="mb-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
              <h3 className="font-bold text-indigo-700 mb-2">Writing Prompt:</h3>
              <p className="text-indigo-900 leading-relaxed italic">
                "Write a 200-word introduction for a new Fintech startup called 'VaultFlow' that aims to simplify cross-border payments for remote freelancers. The tone should be professional yet approachable."
              </p>
            </div>

            <textarea 
              className="w-full h-80 p-6 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-gray-800 leading-relaxed"
              placeholder="Start writing your submission here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <div className="mt-8 flex justify-between items-center">
              <span className="text-sm text-gray-400">{text.length} characters</span>
              <div className="flex gap-4">
                 <button onClick={onBack} className="px-6 py-3 text-gray-500 font-bold hover:text-gray-900">Cancel</button>
                 <button 
                  onClick={handleSubmit}
                  disabled={text.length < 100 || loading}
                  className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg disabled:opacity-50"
                 >
                   {loading ? 'Evaluating...' : 'Submit for Evaluation'}
                 </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 text-center">
          <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${
            result.passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}>
             {result.passed ? (
               <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
             ) : (
               <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
             )}
          </div>
          <h2 className="text-4xl font-bold text-gray-900">
            {result.passed ? 'Congratulations!' : 'Not quite there yet.'}
          </h2>
          <div className="text-6xl font-black text-indigo-600 mb-8">{result.score}%</div>
          
          <div className="bg-white rounded-3xl p-10 border border-gray-100 text-left max-w-2xl mx-auto shadow-sm">
             <h3 className="font-bold text-gray-900 mb-2">Expert Feedback:</h3>
             <p className="text-gray-600 leading-relaxed">{result.feedback}</p>
          </div>

          <div className="flex gap-4 justify-center mt-12">
            {result.passed ? (
               <button 
                onClick={onPass}
                className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
               >
                 Go to Job Feed
               </button>
            ) : (
              <button 
                onClick={() => setResult(null)}
                className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EvaluationPage;
