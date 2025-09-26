
import React from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';
import { ShieldAlertIcon, MapPinIcon, BookOpenIcon, MegaphoneIcon, MoreHorizontalIcon } from './Icons';

type View = 'alerts' | 'map' | 'guides' | 'community' | 'more';

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
  lang: Language;
}

interface NavButtonProps {
    label: string;
    icon: React.ElementType;
    isActive: boolean;
    onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs transition-colors duration-200 ${
        isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-300'
      }`}
    >
      <Icon className="w-6 h-6 mb-1" />
      <span className="font-medium">{label}</span>
    </button>
);


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, lang }) => {
  const navItems = [
    { id: 'alerts' as View, label: UI_STRINGS.alerts[lang], icon: ShieldAlertIcon },
    { id: 'map' as View, label: UI_STRINGS.map[lang], icon: MapPinIcon },
    { id: 'guides' as View, label: UI_STRINGS.guides[lang], icon: BookOpenIcon },
    { id: 'community' as View, label: UI_STRINGS.community[lang], icon: MegaphoneIcon },
    { id: 'more' as View, label: UI_STRINGS.more[lang], icon: MoreHorizontalIcon },
  ];

  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 sticky bottom-0 z-10">
      <div className="max-w-md mx-auto flex justify-around">
        {navItems.map((item) => (
          <NavButton
            key={item.id}
            label={item.label}
            icon={item.icon}
            isActive={activeView === item.id}
            onClick={() => setActiveView(item.id)}
          />
        ))}
      </div>
    </footer>
  );
};

export default BottomNav;
