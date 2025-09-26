
import { Alert, AlertLevel, AlertType, Language } from '../types';

const parseTimeToRelative = (isoTime: string): string => {
  const now = new Date();
  const alertTime = new Date(isoTime);
  const diffInSeconds = Math.floor((now.getTime() - alertTime.getTime()) / 1000);

  const minutes = Math.floor(diffInSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return 'Just now';
};


export const fetchIMDAlerts = async (): Promise<Alert[]> => {
  console.log('Fetching live data from IMD...');
  
  // IMPORTANT: Replace this with your actual, working IMD API endpoint.
  // You might need an API key, and the data structure might be different.
  const API_ENDPOINT = 'https://api.imd.gov.in/v1/warnings/puducherry'; // This is a placeholder

  try {
    const response = await fetch(API_ENDPOINT);

    if (!response.ok) {
      console.error(`API request failed with status: ${response.status}`);
      // In a real app, you might want to handle this more gracefully
      // e.g., show a user-facing error message.
      return []; // Return empty array on error
    }

    const data = await response.json();

    // The following parsing is based on the *assumption* that the API response
    // has a similar structure to the original MOCK_API_RESPONSE.
    // You MUST adjust this based on the actual data from the API.
    if (data && Array.isArray(data.alerts)) {
      const parsedAlerts = data.alerts.map((alert: any) => ({
        ...alert,
        level: alert.level as AlertLevel,
        alertType: alert.alertType as AlertType,
        time: parseTimeToRelative(alert.time) // Assuming the API provides ISO time strings
      }));
      console.log('Data fetched and parsed:', parsedAlerts);
      return parsedAlerts as Alert[];
    } else {
      console.error("Unexpected API response structure:", data);
      return [];
    }

  } catch (error) {
    console.error('An error occurred while fetching data:', error);
    // Handle network errors or other exceptions
    return []; // Return empty array on error
  }
};
