import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-4 border-black p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-yellow-400 p-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
            <Brain className="w-6 h-6" />
          </div>
          <span className="font-black text-2xl tracking-tighter uppercase">{t.navbar.logo}</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 border-2 border-black">
            <Languages className="w-4 h-4 text-gray-500" />
            <select 
              value={language}
              onChange={handleLangChange}
              className="bg-transparent font-bold text-xs focus:outline-none cursor-pointer"
            >
              <option value="English">English</option>
              <option value="Tamil">Tamil (தமிழ்)</option>
              <option value="Hindi">Hindi (हिन्दी)</option>
              <option value="Malayalam">Malayalam (മലയാളம்)</option>
              <option value="Telugu">Telugu (తెలుగు)</option>
              <option value="Kannada">Kannada (கನ್ನಡ)</option>
            </select>
          </div>
          <Link to="/login" className="px-8 py-2 font-black bg-yellow-400 text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all uppercase tracking-widest text-sm">
            {t.navbar.enterClassroom}
          </Link>
        </div>
      </div>
    </nav>
  );
};
