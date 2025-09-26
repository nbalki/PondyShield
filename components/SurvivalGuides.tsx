
import React, { useState } from 'react';
import { Language, SurvivalGuide } from '../types';
import { UI_STRINGS, SURVIVAL_GUIDES_DATA } from '../constants';

interface SurvivalGuidesProps {
  lang: Language;
}

const GuideCard: React.FC<{ guide: SurvivalGuide; lang: Language; onSelect: () => void }> = ({ guide, lang, onSelect }) => (
    <button onClick={onSelect} className="w-full bg-white dark:bg-slate-700 p-4 rounded-lg shadow-md flex items-center space-x-4 transition-transform hover:scale-105">
        <guide.icon className="w-10 h-10 text-blue-500 dark:text-blue-400 flex-shrink-0" />
        <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">{guide.title[lang]}</span>
    </button>
);

const GuideDetail: React.FC<{ guide: SurvivalGuide; lang: Language; onBack: () => void }> = ({ guide, lang, onBack }) => (
    <div className="animate-fade-in">
        <button onClick={onBack} className="mb-4 text-blue-600 dark:text-blue-400 font-semibold">&larr; {UI_STRINGS.guides[lang]}</button>
        <div className="flex items-center mb-4">
            <guide.icon className="w-8 h-8 mr-3 text-blue-600 dark:text-blue-400"/>
            <h2 className="text-2xl font-bold">{guide.title[lang]}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-100 dark:bg-green-900/50 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">{UI_STRINGS.dos[lang]}</h3>
                <ul className="space-y-2">
                    {guide.dos.points.map((point, i) => (
                        <li key={i} className="flex items-start">
                            <span className="text-xl mr-3">{point.icon}</span>
                            <span className="text-green-700 dark:text-green-300">{point.text[lang]}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-red-800 dark:text-red-200 mb-2">{UI_STRINGS.donts[lang]}</h3>
                <ul className="space-y-2">
                    {guide.donts.points.map((point, i) => (
                        <li key={i} className="flex items-start">
                            <span className="text-xl mr-3">{point.icon}</span>
                            <span className="text-red-700 dark:text-red-300">{point.text[lang]}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);

const SurvivalGuides: React.FC<SurvivalGuidesProps> = ({ lang }) => {
  const [selectedGuide, setSelectedGuide] = useState<SurvivalGuide | null>(null);

  if (selectedGuide) {
    return <GuideDetail guide={selectedGuide} lang={lang} onBack={() => setSelectedGuide(null)} />;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">{UI_STRINGS.guides[lang]}</h2>
      <div className="space-y-4">
        {SURVIVAL_GUIDES_DATA.map(guide => (
          <GuideCard key={guide.id} guide={guide} lang={lang} onSelect={() => setSelectedGuide(guide)} />
        ))}
      </div>
    </div>
  );
};

export default SurvivalGuides;
