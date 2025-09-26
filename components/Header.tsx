
import React from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface HeaderProps {
  lang: Language;
  toggleLanguage: () => void;
  onSosClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, toggleLanguage, onSosClick }) => {
  return (
    <header className="bg-blue-600 dark:bg-slate-900 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold">{UI_STRINGS.appName[lang]}</h1>
        <button
          onClick={onSosClick}
          className="bg-red-600 text-white font-bold px-4 py-2 rounded-lg shadow-md hover:bg-red-700 transition-colors text-sm flex items-center animate-pulse"
          aria-label="Activate SOS"
        >
          {UI_STRINGS.sosCta[lang]}
        </button>
      </div>
      <div className="flex items-center space-x-2">
        <span className={`text-sm font-medium ${lang === Language.TA ? 'text-blue-300' : ''}`}>{UI_STRINGS.languageToggle.ta}</span>
        <label htmlFor="language-toggle" className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            id="language-toggle"
            className="sr-only peer"
            checked={lang === Language.EN}
            onChange={toggleLanguage}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-500"></div>
        </label>
        <span className={`text-sm font-medium ${lang === Language.EN ? 'text-blue-300' : ''}`}>{UI_STRINGS.languageToggle.en}</span>
      </div>
    </header>
  );
};

export default Header;
