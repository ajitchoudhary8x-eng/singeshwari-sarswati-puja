
import React, { useState } from 'react';
import { BHAJANS } from '../constants';

const BhajanSection: React.FC = () => {
  const [activeBhajan, setActiveBhajan] = useState(BHAJANS[0]);

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-gold animate-fadeIn">
      <div className="md:flex">
        {/* Main Player Area */}
        <div className="md:w-2/3 bg-black aspect-video flex items-center justify-center relative">
          <iframe 
            width="100%" 
            height="100%" 
            src={`https://www.youtube.com/embed/${activeBhajan.videoId}?autoplay=0`} 
            title={activeBhajan.title}
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>

        {/* Playlist Area */}
        <div className="md:w-1/3 flex flex-col h-[300px] md:h-auto overflow-y-auto bg-gray-50">
          <div className="p-4 bg-yellow-50 border-b border-yellow-100">
            <h3 className="text-xl font-bold text-yellow-800">भजन संगम</h3>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-1">माँ सरस्वती की वंदना</p>
          </div>
          
          <div className="flex-grow">
            {BHAJANS.map((bhajan, index) => (
              <button
                key={index}
                onClick={() => setActiveBhajan(bhajan)}
                className={`w-full text-left p-4 border-b border-gray-200 transition-colors flex items-center gap-4 ${
                  activeBhajan.videoId === bhajan.videoId ? 'bg-yellow-100 border-l-4 border-l-gold' : 'hover:bg-white'
                }`}
              >
                <div className="bg-gold text-yellow-900 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {index + 1}
                </div>
                <div>
                  <p className={`font-semibold text-sm ${activeBhajan.videoId === bhajan.videoId ? 'text-yellow-900' : 'text-gray-700'}`}>
                    {bhajan.title}
                  </p>
                  <p className="text-xs text-gray-400">Popular Bhajan</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-6 bg-white border-t border-gray-100">
        <h4 className="font-bold text-gray-800 mb-2">अमृतवाणी</h4>
        <p className="text-gray-600 text-sm italic">
          "संगीत के सात सुरों की जननी माँ सरस्वती, हमारे जीवन में ज्ञान और प्रकाश का संचार करें।"
        </p>
      </div>
    </div>
  );
};

export default BhajanSection;
