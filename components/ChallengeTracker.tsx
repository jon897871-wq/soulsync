import React from 'react';
import { UserProfile } from '../types';
import { Trophy, Lock, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

interface ChallengeTrackerProps {
  user: UserProfile;
}

// Generate dummy data for the chart based on streak
const generateChartData = (streak: number) => {
    return Array.from({ length: 7 }, (_, i) => ({
        day: `Day ${i + 1}`,
        focus: Math.min(100, (streak > i ? 80 + Math.random() * 20 : 20 + Math.random() * 10)),
    }));
};

export const ChallengeTracker: React.FC<ChallengeTrackerProps> = ({ user }) => {
  const chartData = generateChartData(user.streak);

  return (
    <div className="flex flex-col h-full px-6 pt-8 pb-24 overflow-y-auto">
        <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-1">30-Day Spiritual Journey</h2>
            <p className="text-slate-500">Consistency creates clarity.</p>
        </div>

        {/* Chart Card */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 mb-8">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-700">Focus Score</h3>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">+12%</span>
            </div>
            <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="focus" 
                            stroke="#6366f1" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorFocus)" 
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Challenge Grid */}
        <div className="space-y-4">
             <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-800">The Path</h3>
                <span className="text-indigo-600 font-bold text-sm">{user.streak} / 30 Days</span>
            </div>
            
            <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const isCompleted = day <= user.streak;
                    const isCurrent = day === user.streak + 1;
                    const isLocked = day > user.streak + 1;

                    return (
                        <div 
                            key={day}
                            className={`
                                aspect-square rounded-2xl flex items-center justify-center relative transition-all duration-300
                                ${isCompleted ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : ''}
                                ${isCurrent ? 'bg-white border-2 border-indigo-600 text-indigo-600 animate-pulse' : ''}
                                ${isLocked ? 'bg-slate-100 text-slate-300' : ''}
                            `}
                        >
                            {isCompleted ? (
                                <CheckCircle2 className="w-5 h-5" />
                            ) : isLocked ? (
                                <Lock className="w-4 h-4" />
                            ) : (
                                <span className="font-bold">{day}</span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Milestone Trophy */}
        <div className="mt-8 bg-amber-50 rounded-2xl p-6 flex items-center gap-4 border border-amber-100">
            <div className="bg-amber-100 p-3 rounded-full text-amber-500">
                <Trophy className="w-6 h-6 fill-current" />
            </div>
            <div>
                <h4 className="font-bold text-amber-900">Next Milestone</h4>
                <p className="text-amber-700 text-sm">Reach 7 days to unlock the "Seeker" badge.</p>
            </div>
        </div>
    </div>
  );
};