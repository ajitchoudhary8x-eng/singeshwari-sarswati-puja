
import React from 'react';
import { VANDANA_TEXT, PUJA_DATE } from '../constants';

interface HeroProps {
  onDonateClick: () => void;
  totalDonation: number;
  donorCount: number;
}

const Hero: React.FC<HeroProps> = ({ onDonateClick, totalDonation, donorCount }) => {
  return (
    <div className="text-center animate-fadeIn">
      <div className="relative inline-block mb-8">
        <img 
          src="https://as1.ftcdn.net/jpg/16/66/97/82/1000_F_1666978284_K5ruXZwzG4GnizmPqv1hhMlfL4uh6ISa.jpg" 
          alt="Maa Saraswati" 
          className="rounded-3xl shadow-2xl border-4 border-white object-cover w-full h-64 md:h-96"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-3xl flex items-center justify-center">
          <div className="bg-white bg-opacity-50 p-6 rounded-xl shadow-xl max-w-lg mx-4">
            <h2 className="text-2xl font-bold text-yellow-800 mb-2">माँ शारदे आपका कल्याण करें</h2>
            <p className="text-sm md:text-base italic text-gray-700 whitespace-pre-line leading-relaxed">
              {VANDANA_TEXT}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-gold">
          <p className="text-gray-500 font-semibold mb-1">कुल एकत्रित सहयोग राशि</p>
          <p className="text-4xl font-bold text-yellow-700">₹{totalDonation.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-gold">
          <p className="text-gray-500 font-semibold mb-1">कुल सहयोगियों की संख्या</p>
          <p className="text-4xl font-bold text-yellow-700">{donorCount}</p>
        </div>
      </div>

      <div className="mb-10 p-6 bg-yellow-100 rounded-xl border-2 border-yellow-200 inline-block">
        <p className="text-lg font-bold text-yellow-900">
          पूजा की तिथि: <span className="text-red-600">{PUJA_DATE}</span>
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button 
          onClick={onDonateClick}
          className="bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold py-4 px-10 rounded-full shadow-lg transform transition active:scale-95 flex items-center gap-3"
        >
          <span>परोपकार हेतु सहयोग करें</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <p className="text-sm text-gray-500 max-w-xs">
          आपका छोटा सा सहयोग माँ सरस्वती की आराधना को भव्य बनाने में सहायक होगा।
        </p>
      </div>
    </div>
  );
};

export default Hero;
