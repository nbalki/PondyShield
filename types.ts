
export enum Language {
  EN = 'en',
  TA = 'ta',
}

export enum AlertLevel {
  Advisory = 'Advisory',
  Warning = 'Warning',
  Emergency = 'Emergency',
}

export enum AlertType {
  Cyclone = 'Cyclone',
  Flood = 'Flood',
  Heatwave = 'Heatwave',
}

export interface Alert {
  level: AlertLevel;
  alertType: AlertType;
  title: { [key in Language]: string };
  description: { [key in Language]: string };
  time: string;
}

export enum EmergencyContactCategory {
  General = 'General',
  Medical = 'Medical',
  Authorities = 'Authorities',
  Utilities = 'Utilities',
}

export interface EmergencyContact {
  name: { [key in Language]: string };
  number: string;
  icon: React.ElementType;
  category: EmergencyContactCategory;
}

export enum FeedItemType {
  Official = 'Official',
  User = 'User',
}

export interface FeedItem {
  id: number;
  type: FeedItemType;
  author: { [key in Language]: string };
  content: { [key in Language]: string };
  timestamp: string;
  icon: React.ElementType;
  verified?: boolean;
}

export interface GuideContent {
  title: { [key in Language]: string };
  points: {
    icon: string;
    text: { [key in Language]: string };
  }[];
}

export interface SurvivalGuide {
  id: string;
  title: { [key in Language]: string };
  icon: React.ElementType;
  dos: GuideContent;
  donts: GuideContent;
}

export enum VolunteerNeedStatus {
  Pending = 'Pending',
  Urgent = 'Urgent',
  Met = 'Met',
}

export interface VolunteerNeed {
  id: number;
  title: { [key in Language]: string };
  description: { [key in Language]: string };
  status: VolunteerNeedStatus;
}

export interface MentalHealthResource {
  name: { [key in Language]: string };
  number: string;
}

export interface CalmingContent {
  quote: { [key in Language]: string };
  author: { [key in Language]: string };
}