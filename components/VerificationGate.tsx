
import React, { useState } from 'react';

interface VerificationGateProps {
  onPay: () => void;
  onClose?: () => void;
  isModal?: boolean;
}

const VerificationGate: React.FC<VerificationGateProps> = ({ onPay, onClose, isModal }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      onPay();
    }, 2000);
  };

  const Content = (
    <div className={`bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-2xl max-w-2xl mx-auto overflow-hidden relative ${isModal ? '' : 'mt-10'}`}>
      {isModal && (
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      )}

      <div className="text-center mb-10">
        <div className="inline-block px-4 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          Only 1 Slot Remaining This Week
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Professional Verification</h2>
        <p className="text-gray-500 leading-relaxed">
          VeriWrite maintains a 100% success rate for our writers by ensuring only the most dedicated professionals join our platform.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <div className="bg-gray-50 p-6 rounded-3xl">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white mb-4">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">WhatsApp Training</h4>
          <p className="text-sm text-gray-500">Join an exclusive cohort of 5 writers for a 2-week intensive masterclass led by senior editors.</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-3xl">
          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h4 className="font-bold text-gray-900 mb-2">Lifetime Access</h4>
          <p className="text-sm text-gray-500">Once verified, you gain permanent access to high-ticket remote contracts and our private community.</p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-8 flex flex-col items-center">
         <div className="text-center mb-8">
            <span className="text-gray-400 text-sm line-through">$599.00</span>
            <div className="text-5xl font-black text-indigo-600 mt-1">$300</div>
            <p className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-widest">One-time registration fee</p>
         </div>

         <button 
           onClick={handlePayment}
           disabled={isProcessing}
           className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 disabled:opacity-50"
         >
           {isProcessing ? (
             <>
               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
               Processing Secure Payment...
             </>
           ) : (
             'Pay & Start Training'
           )}
         </button>
         
         <div className="flex items-center gap-6 mt-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
         </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 bg-indigo-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
        <div className="animate-in zoom-in-95 duration-300">
          {Content}
        </div>
      </div>
    );
  }

  return Content;
};

export default VerificationGate;
