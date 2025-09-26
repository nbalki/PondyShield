
import React from 'react';
import { Language, AlertLevel, AlertType } from '../types';
import { ALERTS_DATA } from '../constants';
import { CycloneIcon, WavesIcon, SunIcon } from './Icons';

interface AlertsProps {
  lang: Language;
}

const getAlertStyles = (level: AlertLevel) => {
  switch (level) {
    case AlertLevel.Emergency:
      return {
        bg: 'bg-red-100 dark:bg-red-900/50',
        border: 'border-red-500 dark:border-red-400',
        text: 'text-red-800 dark:text-red-200',
        icon: 'text-red-500 dark:text-red-400',
      };
    case AlertLevel.Warning:
      return {
        bg: 'bg-yellow-100 dark:bg-yellow-900/50',
        border: 'border-yellow-500 dark:border-yellow-400',
        text: 'text-yellow-800 dark:text-yellow-200',
        icon: 'text-yellow-500 dark:text-yellow-400',
      };
    case AlertLevel.Advisory:
      return {
        bg: 'bg-blue-100 dark:bg-blue-900/50',
        border: 'border-blue-500 dark:border-blue-400',
        text: 'text-blue-800 dark:text-blue-200',
        icon: 'text-blue-500 dark:text-blue-400',
      };
  }
};

const alertTypeIcons: { [key in AlertType]: React.ElementType } = {
    [AlertType.Cyclone]: CycloneIcon,
    [AlertType.Flood]: WavesIcon,
    [AlertType.Heatwave]: SunIcon,
};

const Alerts: React.FC<AlertsProps> = ({ lang }) => {
  return (
    <div className="space-y-4">
      {ALERTS_DATA.map((alert, index) => {
        const styles = getAlertStyles(alert.level);
        const Icon = alertTypeIcons[alert.alertType];
        return (
          <div key={index} className={`border-l-4 ${styles.border} ${styles.bg} p-4 rounded-r-lg shadow-sm`}>
            <div className="flex items-start">
              <Icon className={`w-8 h-8 mr-4 flex-shrink-0 ${styles.icon}`} />
              <div className={styles.text}>
                <p className="font-bold text-lg">{alert.title[lang]}</p>
                <p className="text-sm mt-1">{alert.description[lang]}</p>
                <p className="text-xs mt-2 opacity-70">{alert.time}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Alerts;