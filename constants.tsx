import React from 'react';
import { MascotType, Religion, Mood } from './types';

export const RELIGION_OPTIONS = [
  { value: Religion.Christianity, label: 'Christianity', icon: '✝️' },
  { value: Religion.Buddhism, label: 'Buddhism', icon: '☸️' },
  { value: Religion.Islam, label: 'Islam', icon: '☪️' },
  { value: Religion.Judaism, label: 'Judaism', icon: '✡️' },
  { value: Religion.Hinduism, label: 'Hinduism', icon: '🕉️' },
  { value: Religion.SecularMindfulness, label: 'Mindfulness', icon: '🧘' },
  { value: Religion.UniversalSpiritualism, label: 'Spiritual', icon: '✨' },
];

export const MASCOTS: Record<MascotType, { name: string; color: string; component: React.FC<{ className?: string }> }> = {
  [MascotType.Owl]: {
    name: 'Ollie',
    color: 'bg-amber-100 text-amber-600',
    component: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h.01" />
        <path d="M16 12h.01" />
        <path d="M12 16a4 4 0 0 1-4-2.5" />
        <path d="M12 16a4 4 0 0 0 4-2.5" />
        <path d="M12 2a5 5 0 0 1 5 5" />
        <path d="M12 2a5 5 0 0 0-5 5" />
      </svg>
    ),
  },
  [MascotType.Cat]: {
    name: 'Luna',
    color: 'bg-purple-100 text-purple-600',
    component: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21S3 17.9 3 13.44C3 12.24 3.43 11.07 4 10c0 0-1.82-6.42-.42-7 1.39-.58 4.64.26 6.42 2.26.65-.17 1.33-.26 2-.26z" />
        <path d="M9 13h.01" />
        <path d="M15 13h.01" />
        <path d="M10 16.5c1 .5 3 .5 4 0" />
      </svg>
    ),
  },
  [MascotType.Cloud]: {
    name: 'Puff',
    color: 'bg-sky-100 text-sky-600',
    component: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M17.5 19c0-1.7-1.3-3-3-3h-11a4 4 0 1 1 0-8c0-.3.1-.5.1-.8A6 6 0 1 1 14 7c0 .2 0 .4-.1.6 2.3 0 4.3 1.7 4.5 4a3 3 0 0 1 .1 7.4" />
        <path d="M9 13h.01" />
        <path d="M13 13h.01" />
        <path d="M11 16s.5 1 2 0" />
      </svg>
    ),
  },
  [MascotType.Sprout]: {
    name: 'Leafy',
    color: 'bg-green-100 text-green-600',
    component: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 22h20" />
        <path d="M12 22v-9" />
        <path d="M12 13a5 5 0 0 0-5-5c0 0 1.5 6 5 5Z" />
        <path d="M12 13a5 5 0 0 1 5-5c0 0-1.5 6-5 5Z" />
        <path d="M12 13v-3" />
        <circle cx="12" cy="8" r="2" />
      </svg>
    ),
  },
};

export const MOODS: { type: Mood; emoji: string; label: string; color: string }[] = [
    { type: 'Grateful', emoji: '🙏', label: 'Grateful', color: 'bg-amber-100 text-amber-700' },
    { type: 'Anxious', emoji: '😰', label: 'Anxious', color: 'bg-blue-100 text-blue-700' },
    { type: 'Sad', emoji: '🌧️', label: 'Heavy Heart', color: 'bg-indigo-100 text-indigo-700' },
    { type: 'Hopeful', emoji: '🌱', label: 'Hopeful', color: 'bg-green-100 text-green-700' },
    { type: 'Tired', emoji: '🥱', label: 'Tired', color: 'bg-slate-200 text-slate-700' },
    { type: 'Peaceful', emoji: '😌', label: 'Peaceful', color: 'bg-teal-100 text-teal-700' },
    { type: 'Lost', emoji: '🧭', label: 'Lost', color: 'bg-purple-100 text-purple-700' },
    { type: 'Joyful', emoji: '☀️', label: 'Joyful', color: 'bg-yellow-100 text-yellow-700' },
];