import React, { useState, useEffect } from 'react';
import { UserProfile, DailyContent, Mood, JournalEntry } from '../types';
import { generateDailyInsight } from '../services/geminiService';
import { Button } from './Button';
import { Share2, RefreshCw, Heart, ChevronLeft, PenLine } from 'lucide-react';
import { MOODS } from '../constants';

interface PrayerSessionProps {
  user: UserProfile;
  onComplete: (entry: JournalEntry) => void;
  onBack: () => void;
}

export const PrayerSession: React.FC<PrayerSessionProps> = ({ user, onComplete, onBack }) => {
  const [step, setStep] = useState<'mood' | 'content' | 'reflection'>('mood');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [content, setContent] = useState<DailyContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);
  const [reflection, setReflection] = useState('');

  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setLoading(true);
    try {
      const data = await generateDailyInsight(user.religion, user.name, mood);
      setContent(data);
      setStep('content');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    if (content && selectedMood) {
        const entry: JournalEntry = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            mood: selectedMood,
            generatedContent: content,
            userReflection: reflection
        };
        onComplete(entry);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-6 animate-pulse bg-white">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
            <RefreshCw className="w-10 h-10 text-indigo-500 animate-spin" />
        </div>
        <div>
           <h2 className="text-xl font-bold text-slate-800">Connecting to the stars...</h2>
           <p className="text-slate-500 mt-2">Curating wisdom for your heart.</p>
        </div>
      </div>
    );
  }

  // Step 1: Mood Selection
  if (step === 'mood') {
      return (
        <div className="h-full flex flex-col relative bg-slate-50">
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
                <button onClick={onBack} className="p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition">
                    <ChevronLeft className="w-6 h-6 text-slate-700" />
                </button>
            </div>
            
            <div className="flex-1 flex flex-col px-6 pt-20 pb-8 overflow-y-auto">
                <div className="text-center mb-8 animate-in slide-in-from-bottom-4 duration-500">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">How is your heart?</h1>
                    <p className="text-slate-500">Select what resonates with you today.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-bottom-8 duration-700">
                    {MOODS.map((m) => (
                        <button
                            key={m.type}
                            onClick={() => handleMoodSelect(m.type)}
                            className={`p-4 rounded-2xl border-2 border-transparent transition-all hover:scale-[1.02] active:scale-95 flex flex-col items-center gap-2 ${m.color.replace('text-', 'bg-').replace('100', '50')} hover:border-indigo-200`}
                        >
                            <span className="text-4xl">{m.emoji}</span>
                            <span className="font-bold text-slate-700">{m.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      );
  }

  // Step 2 & 3: Content and Reflection
  if (!content) return null;

  return (
    <div className="h-full flex flex-col relative bg-slate-50">
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
             {/* If in reflection mode, allow going back to reading content */}
             {step === 'reflection' ? (
                <button onClick={() => setStep('content')} className="p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition">
                    <ChevronLeft className="w-6 h-6 text-slate-700" />
                </button>
             ) : (
                // If in content mode, user can cancel out
                <button onClick={onBack} className="p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white transition">
                    <ChevronLeft className="w-6 h-6 text-slate-700" />
                </button>
             )}
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {step === 'content' ? 'Daily Wisdom' : 'Your Reflection'}
            </span>
            <div className="w-10" />
        </div>

      <div className="flex-1 overflow-y-auto px-6 pt-20 pb-32">
        
        {step === 'content' ? (
            <div className="max-w-md mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500 fade-in">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-serif font-medium text-slate-800 leading-tight">
                        {content.title}
                    </h1>
                    <div className="w-16 h-1 bg-indigo-200 mx-auto rounded-full" />
                </div>

                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200 border border-slate-100">
                    <p className="text-lg leading-loose text-slate-600 font-medium text-center font-serif">
                        {content.content}
                    </p>
                </div>

                <div className="relative p-6 bg-indigo-50 rounded-2xl border-l-4 border-indigo-500">
                    <span className="absolute top-4 left-2 text-6xl text-indigo-200 opacity-50 font-serif">"</span>
                    <blockquote className="relative z-10 text-slate-700 italic text-center px-4">
                        {content.quote}
                    </blockquote>
                    <p className="text-center text-indigo-600 font-bold text-sm mt-4 uppercase tracking-wider">
                        — {content.author}
                    </p>
                </div>

                <div className="flex gap-4 justify-center pt-4">
                    <button 
                        onClick={() => setLiked(!liked)}
                        className={`p-4 rounded-full transition-all duration-300 ${liked ? 'bg-red-50 text-red-500 scale-110' : 'bg-white text-slate-400 hover:bg-slate-100 shadow-sm'}`}
                    >
                        <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
                    </button>
                </div>
            </div>
        ) : (
            <div className="max-w-md mx-auto space-y-6 animate-in slide-in-from-right-8 duration-500 fade-in h-full flex flex-col">
                <div className="text-center space-y-2">
                    <h1 className="text-2xl font-bold text-slate-800">Journaling</h1>
                    <p className="text-slate-500">Capture this moment.</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-sm text-slate-400 italic mb-2">On: {content.title}</p>
                    <p className="text-slate-600 line-clamp-3 text-sm">{content.content}</p>
                </div>

                <div className="flex-1 bg-white rounded-3xl p-6 shadow-lg border border-indigo-100 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-indigo-600">
                        <PenLine className="w-5 h-5" />
                        <span className="font-bold text-sm uppercase">Your Thoughts</span>
                    </div>
                    <textarea 
                        className="w-full flex-1 resize-none outline-none text-slate-700 text-lg leading-relaxed placeholder:text-slate-300"
                        placeholder="How does this make you feel? What are you grateful for right now?"
                        value={reflection}
                        onChange={(e) => setReflection(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
        {step === 'content' ? (
             <Button 
                fullWidth 
                onClick={() => setStep('reflection')}
                className="shadow-xl shadow-indigo-200"
            >
                Reflect & Finish
            </Button>
        ) : (
            <Button 
                fullWidth 
                onClick={handleFinish}
                className="shadow-xl shadow-indigo-200"
            >
                Complete Session
            </Button>
        )}
       
      </div>
    </div>
  );
};