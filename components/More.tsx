import React, { useState, useMemo } from 'react';
import { Language, VolunteerNeedStatus, EmergencyContact, EmergencyContactCategory } from '../types';
import { 
    UI_STRINGS, 
    EMERGENCY_CONTACTS_DATA, 
    VOLUNTEER_NEEDS_DATA,
    MENTAL_HEALTH_RESOURCES_DATA,
    CALMING_CONTENT_DATA
} from '../constants';
import { PhoneIcon, HeartIcon, UsersIcon, CheckCircleIcon } from './Icons';

interface MoreProps {
  lang: Language;
}

const VolunteerModal: React.FC<{ lang: Language; onClose: () => void }> = ({ lang, onClose }) => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            onClose();
        }, 2000);
    };

    return (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="volunteer-modal-title"
        >
            <div 
              className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-sm animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
                <h2 id="volunteer-modal-title" className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 text-center">{UI_STRINGS.volunteerRegistration[lang]}</h2>
                {submitted ? (
                    <div className="flex flex-col items-center justify-center text-center py-4">
                        <CheckCircleIcon className="w-16 h-16 text-green-500 mb-4"/>
                        <p className="text-lg text-green-600 dark:text-green-400 font-semibold">{UI_STRINGS.thankYouForRegistering[lang]}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{UI_STRINGS.fullName[lang]}</label>
                            <input type="text" id="fullName" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{UI_STRINGS.phoneNumber[lang]}</label>
                            <input type="tel" id="phone" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="skills" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{UI_STRINGS.skills[lang]}</label>
                            <input type="text" id="skills" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div className="flex justify-end gap-4 pt-2">
                            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors">
                                {UI_STRINGS.cancel[lang]}
                            </button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                                {UI_STRINGS.register[lang]}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

const EmergencyContacts: React.FC<{ lang: Language }> = ({ lang }) => {
    const groupedContacts = useMemo(() => {
        return EMERGENCY_CONTACTS_DATA.reduce((acc, contact) => {
            (acc[contact.category] = acc[contact.category] || []).push(contact);
            return acc;
        }, {} as Record<EmergencyContactCategory, EmergencyContact[]>);
    }, []);

    const categories = Object.keys(groupedContacts) as EmergencyContactCategory[];

    return (
        <div className="bg-white dark:bg-slate-700 p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">{UI_STRINGS.emergencyContacts[lang]}</h3>
            <div className="space-y-4">
                {categories.map(category => (
                    <div key={category}>
                        <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-2 border-b-2 border-gray-200 dark:border-slate-600 pb-1">
                           {UI_STRINGS.contactCategories[category][lang]}
                        </h4>
                        <div className="space-y-2">
                            {groupedContacts[category].map(contact => (
                                <div key={contact.number} className="flex justify-between items-center bg-gray-100 dark:bg-slate-600 p-3 rounded">
                                    <div className="flex items-center">
                                        <contact.icon className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-300" />
                                        <span className="font-medium">{contact.name[lang]}</span>
                                    </div>
                                    <a href={`tel:${contact.number}`} className="bg-green-500 text-white font-semibold py-1 px-3 rounded text-sm hover:bg-green-600 flex-shrink-0">
                                        {UI_STRINGS.call[lang]}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const getStatusStyles = (status: VolunteerNeedStatus) => {
    switch (status) {
        case VolunteerNeedStatus.Urgent: return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200';
        case VolunteerNeedStatus.Pending: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200';
        case VolunteerNeedStatus.Met: return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200';
    }
}

const VolunteerCoordination: React.FC<{ lang: Language }> = ({ lang }) => {
    const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
    
    return (
        <>
        <div className="bg-white dark:bg-slate-700 p-4 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
                <UsersIcon className="w-6 h-6 mr-2 text-blue-600 dark:text-blue-400" />
                <h3 className="text-xl font-bold">{UI_STRINGS.volunteerCoordination[lang]}</h3>
            </div>
            <button 
                onClick={() => setIsVolunteerModalOpen(true)}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors mb-4"
            >
                {UI_STRINGS.registerVolunteer[lang]}
            </button>
            <div className="space-y-3">
                {VOLUNTEER_NEEDS_DATA.map(need => (
                    <div key={need.id} className="bg-gray-50 dark:bg-slate-600 p-3 rounded-md">
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold">{need.title[lang]}</h4>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getStatusStyles(need.status)}`}>
                                {need.status}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{need.description[lang]}</p>
                    </div>
                ))}
            </div>
        </div>
        {isVolunteerModalOpen && <VolunteerModal lang={lang} onClose={() => setIsVolunteerModalOpen(false)} />}
        </>
    );
};

const MentalHealth: React.FC<{ lang: Language }> = ({ lang }) => {
    const randomQuote = CALMING_CONTENT_DATA[Math.floor(Math.random() * CALMING_CONTENT_DATA.length)];
    return (
        <div className="bg-white dark:bg-slate-700 p-4 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
                <HeartIcon className="w-6 h-6 mr-2 text-purple-600 dark:text-purple-400" />
                <h3 className="text-xl font-bold">{UI_STRINGS.mentalHealth[lang]}</h3>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-purple-800 dark:text-purple-200">{UI_STRINGS.calmingContent[lang]}</h4>
                <blockquote className="mt-2 border-l-4 border-purple-400 pl-4 italic">
                    <p className="text-purple-700 dark:text-purple-300">"{randomQuote.quote[lang]}"</p>
                    <cite className="text-sm text-purple-500 dark:text-purple-400 block text-right mt-1">- {randomQuote.author[lang]}</cite>
                </blockquote>
            </div>
            <h4 className="font-semibold mb-2">{UI_STRINGS.helplines[lang]}</h4>
            <div className="space-y-2">
                {MENTAL_HEALTH_RESOURCES_DATA.map(resource => (
                    <div key={resource.number} className="flex justify-between items-center bg-gray-100 dark:bg-slate-600 p-3 rounded">
                        <span className="font-medium">{resource.name[lang]}</span>
                        <a href={`tel:${resource.number}`} className="bg-purple-500 text-white font-semibold py-1 px-3 rounded text-sm hover:bg-purple-600">
                            {UI_STRINGS.call[lang]}
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

const More: React.FC<MoreProps> = ({ lang }) => {
  return (
    <div className="space-y-6">
      <EmergencyContacts lang={lang} />
      <VolunteerCoordination lang={lang} />
      <MentalHealth lang={lang} />
    </div>
  );
};

export default More;