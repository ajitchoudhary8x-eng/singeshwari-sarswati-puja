
import React, { useState } from 'react';
import { Donor } from '../types';

interface DonorListProps {
  donors: Donor[];
  isLoading: boolean;
}

const DonorList: React.FC<DonorListProps> = ({ donors, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDonors = donors
    .filter(d => d.status === 'Approved')
    .filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-gold animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-2xl font-bold text-yellow-800">पुण्य कमाने वाले सहयोगी</h2>
        
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder="नाम से खोजें..." 
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-gold outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-bounce h-8 w-8 bg-gold rounded-full"></div>
          <div className="animate-bounce h-8 w-8 bg-yellow-400 rounded-full mx-2" style={{ animationDelay: '0.1s' }}></div>
          <div className="animate-bounce h-8 w-8 bg-yellow-200 rounded-full" style={{ animationDelay: '0.2s' }}></div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-yellow-100">
                <th className="py-4 font-bold text-gray-600">नाम</th>
                <th className="py-4 font-bold text-gray-600 text-right">राशि (₹)</th>
                <th className="py-4 font-bold text-gray-600 text-center hidden md:table-cell">दिनांक</th>
              </tr>
            </thead>
            <tbody>
              {filteredDonors.length > 0 ? (
                filteredDonors.map((donor, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-yellow-50 transition">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold text-xs">
                        {donor.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-800">{donor.name}</span>
                    </td>
                    <td className="py-4 text-right font-bold text-green-600">
                      ₹{donor.amount.toLocaleString()}
                    </td>
                    <td className="py-4 text-center text-gray-500 hidden md:table-cell">
                      {donor.date}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-10 text-center text-gray-400">कोई रिकॉर्ड नहीं मिला</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="mt-8 bg-blue-50 p-4 rounded-xl text-sm text-blue-800 text-center italic">
        "दान देने से धन कम नहीं होता, बल्कि पुण्य का मार्ग प्रशस्त होता है।"
      </div>
    </div>
  );
};

export default DonorList;
