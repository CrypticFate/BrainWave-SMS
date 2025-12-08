export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  USER_DASHBOARD = 'USER_DASHBOARD',
  REWARDS = 'REWARDS',
  REWARDS_COURSES = 'REWARDS_COURSES',
  REWARDS_BOOKS = 'REWARDS_BOOKS',
  REWARDS_AI = 'REWARDS_AI'
}

export enum LoginStep {
  PHONE_INPUT = 'PHONE_INPUT',
  OTP_INPUT = 'OTP_INPUT',
  SET_PASSWORD = 'SET_PASSWORD',
  PASSWORD_INPUT = 'PASSWORD_INPUT'
}

export interface AuthUser {
  phone: string;
  maskedPhone: string;
  createdAt: string;
  hasPassword: boolean;
  passwordHash?: string;
  lastLogin?: string;
  updatedAt?: string;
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

export interface UserStats {
  totalPoints: number;
  rank: number;
  selectedCategories: QuizCategory[];
  answeredQuestions: {
    category: QuizCategory;
    total: number;
    correct: number;
    wrong: number;
  }[];
  weeklyProgress: {
    day: string;
    correct: number;
    wrong: number;
  }[];
  monthlyProgress: {
    week: string;
    correct: number;
    wrong: number;
    points: number;
  }[];
}