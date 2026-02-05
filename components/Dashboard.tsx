import React, { useEffect, useState } from 'react';
import { UserProfile, ViewState } from '../types';
import { MASCOTS } from '../constants';
import { generateMascotMessage } from '../services/geminiService';
import { Button } from './Button';
import { Flame, Play } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  onChangeView: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onChangeView }) => {
  const [message, setMessage] = useState<string>('Loading thought for the day...');
  
  useEffect(() => {
    let isMounted = true;
    generateMascotMessage(user.religion, MASCOTS[user.mascot].name, user.streak)
      .then(msg => {
        if (isMounted) setMessage(msg);
      });
      
    return () => { isMounted = false; };
  }, [user.religion, user.mascot, user.streak]);

  const MascotComponent = MASCOTS[user.mascot].component;
  const mascotData = MASCOTS[user.mascot];

  return (
    <div className="flex flex-col h-full px-6 pt-8 pb-24 overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
          <h2 className="text-slate-500 font-semibold text-sm uppercase tracking-wide">Good Morning,</h2>
          <h1 className="text-3xl font-extrabold text-slate-800">{user.name}</h1>
        </div>
        <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full border border-orange-100 shadow-sm">
          <Flame className="w-4 h-4 fill-current" />
          <span className="font-bold">{user.streak}</span>
        </div>
      </div>

      {/* Mascot Card */}
      <div className="relative bg-white rounded-[2rem] p-6 shadow-xl shadow-indigo-100 border border-slate-50 mb-8 transform transition-all hover:scale-[1.01]">
        <div className={`absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 ${mascotData.color.split(' ')[0]} rounded-full flex items-center justify-center border-4 border-white shadow-lg`}>
           <MascotComponent className={`w-14 h-14 ${mascotData.color.split(' ')[1]}`} />
        </div>
        
        <div className="mt-12 text-center space-y-4">
          <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider">
            Daily Wisdom
          </div>
          <p className="text-lg font-medium text-slate-700 leading-relaxed">
            "{message}"
          </p>
          <p className="text-sm font-bold text-slate-400">- {mascotData.name}</p>
        </div>
      </div>

      {/* Action Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-lg shadow-indigo-200 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
        
        <h3 className="text-2xl font-bold mb-2">Today's Session</h3>
        <p className="text-indigo-100 mb-6 opacity-90">Take 5 minutes to reconnect with your spirit and find inner peace.</p>
        
        <Button 
          variant="secondary" 
          fullWidth 
          onClick={() => onChangeView('prayer')}
          className="bg-white text-indigo-600 hover:bg-indigo-50 border-0"
        >
          <Play className="w-5 h-5 fill-current" />
          Start Prayer
        </Button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <span className="text-2xl block mb-1">🎯</span>
            <span className="text-xs font-bold text-slate-400 uppercase">Goal</span>
            <div className="font-bold text-slate-800">Peaceful Mind</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
             <span className="text-2xl block mb-1">📅</span>
             <span className="text-xs font-bold text-slate-400 uppercase">Consistency</span>
             <div className="font-bold text-slate-800">Top 10%</div>
        </div>
      </div>

    </div>
  );
};