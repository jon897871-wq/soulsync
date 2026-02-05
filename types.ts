export enum Religion {
  Christianity = 'Christianity',
  Buddhism = 'Buddhism',
  Islam = 'Islam',
  Judaism = 'Judaism',
  Hinduism = 'Hinduism',
  SecularMindfulness = 'Secular Mindfulness',
  UniversalSpiritualism = 'Universal Spiritualism'
}

export enum MascotType {
  Owl = 'Owl',
  Cat = 'Cat',
  Cloud = 'Cloud',
  Sprout = 'Sprout'
}

export type Mood = 'Grateful' | 'Anxious' | 'Sad' | 'Hopeful' | 'Tired' | 'Peaceful' | 'Lost' | 'Joyful';

export interface JournalEntry {
  id: string;
  date: string; // ISO String
  mood: Mood;
  generatedContent: DailyContent;
  userReflection: string;
}

export interface UserProfile {
  name: string;
  religion: Religion;
  mascot: MascotType;
  streak: number;
  completedDays: string[]; // ISO date strings
  isOnboarded: boolean;
  journal: JournalEntry[];
}

export interface DailyContent {
  title: string;
  content: string;
  quote: string;
  author: string;
}

export interface ChallengeDay {
  day: number;
  completed: boolean;
  locked: boolean;
}

export type ViewState = 'onboarding' | 'dashboard' | 'prayer' | 'challenge' | 'profile';