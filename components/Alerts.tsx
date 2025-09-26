
import React, { useState, useEffect } from 'react';
import { Language, AlertLevel, AlertType, Alert } from '../types';
import { fetchIMDAlerts } from '../services/api';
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
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAlerts = async () => {
      setLoading(true);
      const fetchedAlerts = await fetchIMDAlerts();
      setAlerts(fetchedAlerts);
      setLoading(false);
    };

    getAlerts();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg shadow-sm animate-pulse">
            <div className="flex items-start">
              <div className="w-8 h-8 mr-4 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
              <div className="flex-1">
                <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mt-2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert, index) => {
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
