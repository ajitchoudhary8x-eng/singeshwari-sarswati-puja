
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DonationForm from './components/DonationForm';
import DonorList from './components/DonorList';
import BhajanSection from './components/BhajanSection';
import Receipt from './components/Receipt';
import SupportSection from './components/SupportSection';
import Footer from './components/Footer';
import { AppSection, Donor } from './types';
import { APPS_SCRIPT_URL } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [lastReceipt, setLastReceipt] = useState<Donor | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDonors = async () => {
    if (!APPS_SCRIPT_URL) {
      console.warn("Apps Script URL not set. Using local mock data.");
      setDonors([
        { receiptNo: 'SP-1001', name: 'Sample Donor', mobile: '9876543210', amount: 501, screenshotLink: '#', date: '01/01/2026', status: 'Approved' }
      ]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(APPS_SCRIPT_URL);
      const data = await res.json();
      setDonors(data);
    } catch (error) {
      console.error("Error fetching donors:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleDonationSuccess = (newDonor: Donor) => {
    setLastReceipt(newDonor);
    setActiveSection(AppSection.RECEIPT);
    fetchDonors(); // Refresh the list
  };

  const totalDonation = donors.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen flex flex-col saraswati-gradient">
      <Header activeSection={activeSection} onNavClick={setActiveSection} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        {activeSection === AppSection.HOME && (
          <Hero 
            onDonateClick={() => setActiveSection(AppSection.DONATE)} 
            totalDonation={totalDonation}
            donorCount={donors.length}
          />
        )}
        
        {activeSection === AppSection.DONATE && (
          <DonationForm onSuccess={handleDonationSuccess} />
        )}
        
        {activeSection === AppSection.LIST && (
          <DonorList donors={donors} isLoading={isLoading} />
        )}
        
        {activeSection === AppSection.MUSIC && (
          <BhajanSection />
        )}
        
        {activeSection === AppSection.RECEIPT && lastReceipt && (
          <Receipt donor={lastReceipt} />
        )}

        {activeSection === AppSection.SUPPORT && (
          <SupportSection />
        )}
      </main>

      <Footer />
      
      <div className="bg-yellow-100 text-yellow-800 text-center text-xs py-1 border-t border-yellow-200 fixed bottom-0 w-full z-50 print:hidden">
        "यह वेबसाइट केवल पूजा सहयोग हेतु है"
      </div>
    </div>
  );
};

export default App;
