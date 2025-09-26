
import React, { useState, useCallback } from 'react';
import { Language } from './types';
import { UI_STRINGS } from './constants';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Alerts from './components/Alerts';
import CrisisMap from './components/CrisisMap';
import SurvivalGuides from './components/SurvivalGuides';
import CommunityFeed from './components/CommunityFeed';
import More from './components/More';

type View = 'alerts' | 'map' | 'guides' | 'community' | 'more';

const SosModal: React.FC<{ lang: Language; onConfirm: () => void; onCancel: () => void; }> = ({ lang, onConfirm, onCancel }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-modal-title"
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-sm text-center animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/50 rounded-full">
            <span className="text-4xl text-red-600 dark:text-red-400">🆘</span>
        </div>
        <h2 id="sos-modal-title" className="text-2xl font-bold text-gray-900 dark:text-gray-100">{UI_STRINGS.sosModalTitle[lang]}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{UI_STRINGS.sosModalBody[lang]}</p>
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-6 py-3 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors"
          >
            {UI_STRINGS.sosModalCancel[lang]}
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
          >
            {UI_STRINGS.sosModalProceed[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};


const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [activeView, setActiveView] = useState<View>('alerts');
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);

  const toggleLanguage = useCallback(() => {
    setLanguage(prevLang => prevLang === Language.EN ? Language.TA : Language.EN);
  }, []);

  const handleSosConfirm = () => {
    const timestamp = new Date().toLocaleString();
    const location = "Pondicherry"; // Placeholder for real GPS data
    const message = UI_STRINGS.sosMessage(location, timestamp)[language];
    window.location.href = `sms:?&body=${encodeURIComponent(message)}`;
    setIsSosModalOpen(false);
  };
  
  const renderView = () => {
    switch (activeView) {
      case 'alerts':
        return <Alerts lang={language} />;
      case 'map':
        return <CrisisMap lang={language} />;
      case 'guides':
        return <SurvivalGuides lang={language} />;
      case 'community':
        return <CommunityFeed lang={language} />;
      case 'more':
        return <More lang={language} />;
      default:
        return <Alerts lang={language} />;
    }
  };

  return (
    <div className="min-h-screen font-sans bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <div className="max-w-md mx-auto w-full flex flex-col flex-grow shadow-lg bg-white dark:bg-slate-800 relative">
        <Header 
          lang={language} 
          toggleLanguage={toggleLanguage} 
          onSosClick={() => setIsSosModalOpen(true)}
        />
        <main className="flex-grow p-4 overflow-y-auto">
          {renderView()}
        </main>
        
        <BottomNav activeView={activeView} setActiveView={setActiveView} lang={language} />

        {isSosModalOpen && (
          <SosModal 
            lang={language}
            onConfirm={handleSosConfirm}
            onCancel={() => setIsSosModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default App;
