
import React from 'react';
import { AppSection } from '../types';

interface HeaderProps {
  activeSection: AppSection;
  onNavClick: (section: AppSection) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, onNavClick }) => {
  const navItems = [
    { id: AppSection.HOME, label: 'मुख्य पृष्ठ' },
    { id: AppSection.DONATE, label: 'सहयोग करें' },
    { id: AppSection.LIST, label: 'सहयोगी सूची' },
    { id: AppSection.MUSIC, label: 'भजन संगम' },
    { id: AppSection.SUPPORT, label: 'सहायता' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-40 border-b-4 border-gold">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between py-3">
        <div className="flex items-center space-x-3 mb-2 md:mb-0 cursor-pointer" onClick={() => onNavClick(AppSection.HOME)}>
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
            ॐ
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-yellow-800 tracking-wide">
            सरस्वती पूजा <span className="text-gold">महोत्सव</span>
          </h1>
        </div>
        
        <nav className="flex flex-wrap justify-center space-x-1 md:space-x-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className={`px-3 py-2 m-1 rounded-md text-sm font-semibold transition-colors ${
                activeSection === item.id 
                ? 'bg-yellow-400 text-white' 
                : 'text-yellow-900 hover:bg-yellow-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
