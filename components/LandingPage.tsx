
import React, { useState } from 'react';

interface LandingPageProps {
  onRegister: (name: string, email: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onRegister }) => {
  const [showReg, setShowReg] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg"></div>
          VeriWrite
        </div>
        <div className="hidden md:flex gap-8 font-medium text-gray-600">
          <a href="#" className="hover:text-indigo-600">For Writers</a>
          <a href="#" className="hover:text-indigo-600">For Employers</a>
          <a href="#" className="hover:text-indigo-600">Pricing</a>
        </div>
        <button 
          onClick={() => setShowReg(true)}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-md"
        >
          Join Now
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full font-semibold text-sm mb-6 uppercase tracking-wider">
            Premium Writing Marketplace
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-900 mb-8">
            Get Verified.<br/>
            Get Trained.<br/>
            <span className="text-indigo-600">Get Remote Jobs.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
            The world's first gated job platform for elite writers. We train you, verify your skills, and connect you with high-paying remote clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setShowReg(true)}
              className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
            >
              Become a Verified Writer
            </button>
            <button className="bg-white text-gray-800 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all">
              Post a Writing Job
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <img 
            src="https://picsum.photos/seed/writing/800/600" 
            alt="Writer working" 
            className="rounded-3xl shadow-2xl relative z-10 border-8 border-white"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Path to Premium Writing</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We don't just list jobs. We build careers by ensuring every writer on our platform is truly world-class.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Register", desc: "Create your profile and submit your initial portfolio." },
              { step: "02", title: "Train", desc: "Complete our rigorous 2-week professional writing program." },
              { step: "03", title: "Evaluate", desc: "Pass our blind evaluation test to prove your mastery." },
              { step: "04", title: "Work", desc: "Gain exclusive access to high-paying remote contracts." },
            ].map((s, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-indigo-100 mb-4">{s.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      {showReg && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-3xl p-10 shadow-2xl relative">
            <button 
              onClick={() => setShowReg(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold mb-2">Create your account</h2>
            <p className="text-gray-600 mb-8">Join the elite network of remote writers.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="john@example.com"
                />
              </div>
              <button 
                onClick={() => onRegister(name, email)}
                disabled={!name || !email}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold mt-4 hover:bg-indigo-700 transition-all disabled:opacity-50"
              >
                Start My Journey
              </button>
            </div>
            <p className="text-xs text-center text-gray-400 mt-6 px-4">
              By clicking "Start My Journey", you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
