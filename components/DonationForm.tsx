
import React, { useState } from 'react';
import { UPI_ID, BANK_DETAILS, APPS_SCRIPT_URL } from '../constants';
import { Donor } from '../types';

interface DonationFormProps {
  onSuccess: (donor: Donor) => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    amount: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert("कृपया भुगतान का स्क्रीनशॉट अपलोड करें");
      return;
    }

    if (!APPS_SCRIPT_URL) {
      alert("Error: APPS_SCRIPT_URL is not configured in constants.tsx");
      return;
    }

    setIsSubmitting(true);

    try {
      const base64File = await fileToBase64(file);
      
      const payload = {
        name: formData.name,
        mobile: formData.mobile,
        amount: parseInt(formData.amount),
        file: base64File
      };

      // We use text/plain to avoid CORS "OPTIONS" preflight which Google Apps Script doesn't support
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const result = await response.json();

      if (result.status === "success") {
        const newDonor: Donor = {
          receiptNo: result.receiptNo,
          name: formData.name,
          mobile: formData.mobile,
          amount: parseInt(formData.amount),
          screenshotLink: result.fileUrl || '#',
          date: result.date,
          status: 'Pending'
        };
        onSuccess(newDonor);
      } else {
        throw new Error(result.message || "Failed to submit data to sheet");
      }

    } catch (error: any) {
      console.error("Submission Error:", error);
      alert(`त्रुटि: ${error.message}\n\nकृपया सुनिश्चित करें कि आपने Apps Script को 'Anyone' के लिए Deploy किया है।`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-gold animate-slideUp">
      <div className="md:flex">
        {/* Left Side: Payment Info */}
        <div className="md:w-1/2 bg-yellow-50 p-8 border-r border-gray-100">
          <h2 className="text-2xl font-bold text-yellow-800 mb-6 border-b-2 border-yellow-200 pb-2">भुगतान विवरण</h2>
          
          <div className="mb-8 text-center">
            <div className="bg-white p-4 rounded-xl shadow-md inline-block mb-4 border-2 border-dashed border-gold">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${UPI_ID}&pn=SaraswatiPuja&am=0&cu=INR`} 
                alt="QR Code" 
                className="w-48 h-48 mx-auto"
              />
            </div>
            <p className="text-gray-600 text-sm">QR कोड स्कैन करके भुगतान करें</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <p className="text-xs text-gray-500 uppercase font-bold">UPI ID</p>
              <p className="text-lg font-mono text-blue-700">{UPI_ID}</p>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <p className="text-xs text-gray-500 uppercase font-bold">बैंक खाता विवरण</p>
              <p className="font-semibold text-gray-800">{BANK_DETAILS.name}</p>
              <p className="text-sm text-gray-600">{BANK_DETAILS.bank}</p>
              <p className="text-sm text-gray-600">अकाउंट: {BANK_DETAILS.account}</p>
              <p className="text-sm text-gray-600">IFSC: {BANK_DETAILS.ifsc}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-yellow-800 mb-6 border-b-2 border-yellow-200 pb-2">सहयोग फॉर्म</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">सहयोगी का नाम *</label>
              <input 
                type="text" 
                name="name"
                required 
                value={formData.name}
                onChange={handleInputChange}
                placeholder="अपना पूरा नाम लिखें"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">मोबाइल नंबर *</label>
              <input 
                type="tel" 
                name="mobile"
                required 
                pattern="[0-9]{10}"
                value={formData.mobile}
                onChange={handleInputChange}
                placeholder="10 अंकों का नंबर"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">सहयोग राशि (₹) *</label>
              <input 
                type="number" 
                name="amount"
                required 
                min="1"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="राशि प्रविष्ट करें"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">भुगतान स्क्रीनशॉट *</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-gold transition-colors cursor-pointer relative">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none">
                      <span>फाइल चुनें</span>
                      <input type="file" className="sr-only" accept="image/*" required onChange={handleFileChange} />
                    </label>
                    <p className="pl-1">या यहाँ खींचें</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG 10MB तक</p>
                  {file && <p className="text-sm text-green-600 font-bold mt-2">✓ {file.name}</p>}
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full bg-gold hover:bg-yellow-500 text-yellow-900 font-bold py-4 rounded-xl shadow-lg transform transition active:scale-95 flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3 text-yellow-900" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  प्रोसेस हो रहा है...
                </>
              ) : (
                'सहयोग विवरण भेजें'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonationForm;
