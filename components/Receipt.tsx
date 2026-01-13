
import React from 'react';
import { Donor } from '../types';
import { COMMITTEE_MEMBERS, CONTACT_NUMBERS } from '../constants';

interface ReceiptProps {
  donor: Donor;
}

const Receipt: React.FC<ReceiptProps> = ({ donor }) => {
  const handlePrint = () => {
    // Small timeout ensures the UI is settled before printing
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="max-w-2xl mx-auto mb-10 px-4">
      <div 
        id="receipt-content" 
        className="bg-white p-6 md:p-10 rounded-2xl shadow-2xl border-4 border-gold relative overflow-hidden print:border-8 print:shadow-none print:m-0 print:rounded-none"
      >
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
          <span className="text-[8rem] font-bold rotate-0">ER. AJIT</span>
        </div>

        {/* Header Section */}
        <div className="text-center mb-6 relative z-10 border-b-2 border-yellow-100 pb-4">
          <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-3 shadow-lg print:shadow-none">
            ॐ
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-yellow-800 uppercase tracking-tighter">सरस्वती पूजा आयोजन समिति</h1>
          <p className="text-md font-bold text-yellow-600">सिंगेस्वरी, बौंसी, 813104</p>
          <div className="flex justify-center items-center gap-2 mt-2">
            <span className="h-1 w-8 bg-yellow-400 rounded-full"></span>
            <h2 className="text-lg font-bold text-gray-600 uppercase tracking-[0.1em]">सहयोग पावती</h2>
            <span className="h-1 w-8 bg-yellow-400 rounded-full"></span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 mb-6 relative z-10">
          <div className="space-y-3">
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase">पावती संख्या / Receipt No</p>
              <p className="text-md font-mono font-bold text-yellow-700">{donor.receiptNo}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase">सहयोगी का नाम / Name</p>
              <p className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-1">{donor.name}</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase">दिनांक / Date</p>
              <p className="text-md font-bold text-gray-700">{donor.date}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase">सहयोग राशि / Amount</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-green-700">₹{donor.amount.toLocaleString()}</span>
                <span className="text-sm font-bold text-green-600">/-</span>
              </div>
            </div>
          </div>
        </div>

        {/* Members & Contact Info (NEW SECTION) */}
        <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-100 mb-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 className="text-[10px] font-black text-yellow-800 uppercase mb-2 border-b border-yellow-200 inline-block">मुख्य सदस्य (Main Members)</h4>
              <ul className="text-xs text-gray-700 font-bold space-y-0.5">
                {COMMITTEE_MEMBERS.map((member, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-yellow-500">•</span> {member}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-yellow-800 uppercase mb-2 border-b border-yellow-200 inline-block">संपर्क (Contact Us)</h4>
              <ul className="text-xs text-gray-700 font-mono font-bold space-y-0.5">
                {CONTACT_NUMBERS.map((num, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-yellow-500">☏</span> {num}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6 relative z-10">
          <div className="text-center sm:text-left">
            <div className="bg-green-50 text-green-700 text-[9px] font-bold px-3 py-1 rounded-full border border-green-100 inline-block mb-1">
              ✓ Verified Online Payment
            </div>
            <p className="text-[9px] text-gray-400 italic">This is a system generated receipt.<br/>Subject to verification.</p>
          </div>
          
          <div className="text-center">
            <div className="relative inline-block mb-1">
              <div className="w-20 h-20 border-2 border-yellow-200/50 rounded-full flex items-center justify-center rotate-[-12deg]">
                <span className="text-[8px] font-black text-yellow-800/40 uppercase text-center leading-none">सरस्वती पूजा<br/>समिति<br/>बौंसी</span>
              </div>
            </div>
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest border-t border-gray-200 pt-1">हस्ताक्षर</p>
          </div>
        </div>

        {/* Buttons (Hidden when printing) */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 print:hidden relative z-10">
          <button 
            onClick={handlePrint}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-black py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            रसीद प्रिंट / डाउनलोड
          </button>
          
          <button 
            onClick={() => window.location.reload()}
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 px-6 rounded-xl transition active:scale-95"
          >
            वापस जाएं
          </button>
        </div>
      </div>
      
      <div className="mt-6 text-center print:hidden">
        <p className="text-xs text-yellow-800 font-bold bg-yellow-100/40 py-2 px-4 rounded-full inline-block">
          🙏 माँ शारदे आपका कल्याण करें।
        </p>
      </div>
    </div>
  );
};

export default Receipt;
