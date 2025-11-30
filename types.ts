export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD'
}

export enum QuizCategory {
  GENERAL = 'General Knowledge',
  SPORTS = 'Sports',
  SCIENCE = 'Science',
  HISTORY = 'History',
  ISLAMIC = 'Islamic Studies'
}

export interface AppConfig {
  applicationId: string;
  password: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
  scheduledTime: string; // HH:mm format
  scheduledDate: string; // YYYY-MM-DD format
  category: QuizCategory;
  status: 'PENDING' | 'SENT';
}

export interface Subscriber {
  id: string;
  phone: string;
  maskedPhone: string;
  category: QuizCategory;
  status: 'ACTIVE' | 'INACTIVE';
  joinDate: string;
  score: number;
}

export interface AnalyticsData {
  activeSubscribers: number;
  dailyRevenue: number;
  todaysResponses: number;
  deliveryRate: number;
  dailyData: { time: string; responses: number }[];
  categoryDistribution: { name: string; value: number }[];
}

export enum SubscriptionStep {
  INPUT_DETAILS = 'INPUT_DETAILS',
  INPUT_OTP = 'INPUT_OTP',
  SUCCESS = 'SUCCESS'
}

export interface UserLeaderboard {
  rank: number;
  maskedPhone: string;
  category: QuizCategory;
  score: number;
}