import React from 'react';
import { UserProfile, JournalEntry } from '../types';
import { Button } from './Button';
import { Settings, LogOut, Moon, Book, Calendar } from 'lucide-react';
import { MOODS } from '../constants';

interface ProfileProps {
    user: UserProfile;
    onLogout: () => void;
}

const JournalCard: React.FC<{ entry: JournalEntry }> = ({ entry }) => {
    const moodConfig = MOODS.find(m => m.type === entry.mood) || MOODS[0];
    const date = new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-3">
            <div className="flex justify-between items-start mb-2">
                <div className={`px-2 py-1 rounded-lg text-xs font-bold ${moodConfig.color}`}>
                    {moodConfig.emoji} {entry.mood}
                </div>
                <span className="text-xs text-slate-400">{date}</span>
            </div>
            <h4 className="font-bold text-slate-700 mb-1">{entry.generatedContent.title}</h4>
            {entry.userReflection && (
                <div className="mt-2 pl-3 border-l-2 border-indigo-100">
                    <p className="text-sm text-slate-600 italic line-clamp-2">"{entry.userReflection}"</p>
                </div>
            )}
        </div>
    );
}

export const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  return (
    <div className="h-full flex flex-col overflow-hidden bg-slate-50">
        
        {/* Header Profile Section */}
        <div className="bg-white pb-6 pt-12 px-6 rounded-b-[2.5rem] shadow-sm z-10 shrink-0">
            <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-white shadow-xl">
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{user.religion}</span>
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <div className="flex-1 bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                    <span className="block text-2xl font-bold text-slate-800">{user.streak}</span>
                    <span className="text-xs text-slate-500 uppercase font-bold">Day Streak</span>
                </div>
                <div className="flex-1 bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                    <span className="block text-2xl font-bold text-slate-800">{user.journal?.length || 0}</span>
                    <span className="text-xs text-slate-500 uppercase font-bold">Sessions</span>
                </div>
            </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            
            {/* Journal History */}
            <div className="animate-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-2 mb-4">
                    <Book className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-slate-800">Your Journey</h3>
                </div>
                
                {(!user.journal || user.journal.length === 0) ? (
                    <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-slate-200">
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <p className="text-slate-500 text-sm">No sessions yet.</p>
                        <p className="text-slate-400 text-xs mt-1">Start a prayer to begin your journal.</p>
                    </div>
                ) : (
                    <div className="space-y-1">
                        {[...user.journal].reverse().map(entry => (
                            <JournalCard key={entry.id} entry={entry} />
                        ))}
                    </div>
                )}
            </div>

            {/* Settings */}
            <div className="space-y-3 pb-20">
                <h3 className="font-bold text-slate-800 mb-2">Preferences</h3>
                <Button variant="outline" fullWidth className="justify-start bg-white hover:bg-slate-50">
                    <Settings className="w-5 h-5 mr-2" /> Account Settings
                </Button>
                <Button variant="outline" fullWidth className="justify-start bg-white hover:bg-slate-50">
                    <Moon className="w-5 h-5 mr-2" /> Dark Mode (Coming Soon)
                </Button>
                <Button variant="ghost" fullWidth className="justify-start text-red-500 hover:text-red-600 hover:bg-red-50" onClick={onLogout}>
                    <LogOut className="w-5 h-5 mr-2" /> Reset Profile
                </Button>
                
                <div className="text-center pt-8 pb-4">
                    <p className="text-xs text-slate-300 font-semibold">SoulSync v1.1</p>
                </div>
            </div>
        </div>
    </div>
  );
};