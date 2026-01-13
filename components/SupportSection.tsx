
import React from 'react';

const SupportSection: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-gold mb-8">
        <h2 className="text-3xl font-bold text-yellow-800 mb-6 text-center">सहायता एवं संपर्क (Support)</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
              <div className="bg-yellow-400 p-3 rounded-full text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">पूजा स्थल का पता</h3>
                <p className="text-gray-600">सिंगेस्वरी, बौंसी,</p>
                <p className="text-gray-600">बांका, बिहार - 813104</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
              <div className="bg-yellow-400 p-3 rounded-full text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">संपर्क नंबर</h3>
                <p className="text-gray-600">+91 76316 80636 </p>
                <p className="text-gray-600">+91 62021 82375 </p>
              </div>
            </div>
          </div>

          {/* Committee Message */}
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-200">
            <h3 className="font-bold text-xl text-yellow-800 mb-4">समिति का संदेश</h3>
            <p className="text-gray-600 italic leading-relaxed mb-4">
              "यदि आपको सहयोग करने में कोई समस्या आ रही है या आप पूजा आयोजन के बारे में अधिक जानकारी चाहते हैं, तो कृपया ऊपर दिए गए नंबरों पर संपर्क करें।"
            </p>
            <p className="text-gray-600 leading-relaxed">
              माँ सरस्वती की आराधना को भव्य और सुचारू बनाने के लिए हम आपके सुझावों का भी स्वागत करते हैं।
            </p>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-bold text-gray-700 mb-2">मुख्य सदस्य:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• श्री अमरेश चौधरी</li>
                <li>• श्री दिवाकर चौधरी</li>
                <li>• श्री रवि साह</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-3xl shadow-lg p-2 h-64 border-2 border-yellow-500 overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d215.18577330442736!2d87.06143377061605!3d24.788755167964887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f0f900344f4085%3A0xc1c2059908e6756f!2zMTArMiBIaWdoIFNjaG9vbCDgpLjgpL_gpILgpLngpYfgpLbgpY3gpLXgpLDgpYAg4KSs4KWM4KSC4KS44KWA!5e1!3m2!1sen!2sin!4v1768308886045!5m2!1sen!2sin"
          className="w-full h-full rounded-2xl"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Singeswari Bounsi Location"
        />
      </div>
    </div>
  );
};

export default SupportSection;
