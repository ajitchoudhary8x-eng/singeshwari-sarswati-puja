
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-10 print:hidden">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <span className="text-gold font-bold">ॐ</span>
          <span className="text-gray-300">|</span>
          <span className="text-yellow-700 font-bold uppercase tracking-widest text-xs">आयोजक</span>
          <span className="text-gray-300">|</span>
          <span className="text-gold font-bold">ॐ</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800">सरस्वती पूजा आयोजन समिति</h3>
        <p className="text-yellow-600 font-bold mb-3">सिंगेस्वरी, बौंसी, 813104</p>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
          समस्त नगरवासियों के सहयोग से आयोजित होने वाला यह महापर्व ज्ञान और कला की देवी को समर्पित है।
        </p>

        <div className="flex justify-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
            <span className="sr-only">Facebook</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
            <span className="sr-only">WhatsApp</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2c-5.523 0-10 4.477-10 10 0 1.76.455 3.415 1.251 4.864l-1.282 4.676 4.821-1.264c1.408.761 3.012 1.192 4.71 1.192 5.523 0 10-4.477 10-10 0-5.523-4.477-10-10-10zm0 18.25c-1.503 0-2.915-.378-4.155-1.042l-.298-.16-2.507.658.67-2.44-.176-.282c-.732-1.168-1.159-2.553-1.159-4.034 0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5-3.36 7.5-7.5 7.5z" /></svg>
          </a>
        </div>
        
        <p className="mt-8 text-xs text-gray-400">
          &copy; {new Date().getFullYear()} सरस्वती पूजा समिति. सर्वाधिकार सुरक्षित। <br/>
          पता: सिंगेस्वरी, बौंसी, बिहार - 813104
        </p>
      </div>
    </footer>
  );
};

export default Footer;
