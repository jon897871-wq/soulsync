import React, { useState } from 'react';
import { Religion, MascotType, UserProfile } from '../types';
import { RELIGION_OPTIONS, MASCOTS } from '../constants';
import { Button } from './Button';
import { ArrowRight, Check } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: Partial<UserProfile>) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [religion, setReligion] = useState<Religion | null>(null);
  const [mascot, setMascot] = useState<MascotType | null>(null);

  const handleNext = () => {
    if (step === 1 && name) setStep(2);
    else if (step === 2 && religion) setStep(3);
    else if (step === 3 && mascot) {
      onComplete({ name, religion: religion, mascot: mascot });
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Progress Dots */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`w-2 h-2 rounded-full transition-colors ${step >= s ? 'bg-indigo-600' : 'bg-slate-200'}`} />
        ))}
      </div>

      <div className="w-full flex-1 flex flex-col justify-center">
        {step === 1 && (
          <div className="space-y-6 text-center">
            <h1 className="text-3xl font-extrabold text-slate-800">
              Welcome to <span className="text-indigo-600">SoulSync</span>
            </h1>
            <p className="text-slate-500 text-lg">Your daily spiritual companion for peace and mindfulness.</p>
            <div className="pt-4">
              <label className="block text-left text-sm font-semibold text-slate-700 mb-2">What should we call you?</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-lg"
                autoFocus
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Choose your path</h2>
            <div className="grid grid-cols-1 gap-3 max-h-[60vh] overflow-y-auto scrollbar-hide">
              {RELIGION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setReligion(opt.value)}
                  className={`flex items-center p-4 rounded-2xl border-2 transition-all ${
                    religion === opt.value
                      ? 'border-indigo-600 bg-indigo-50 shadow-md scale-[1.02]'
                      : 'border-slate-100 bg-white hover:border-indigo-200'
                  }`}
                >
                  <span className="text-2xl mr-4">{opt.icon}</span>
                  <span className="font-semibold text-lg text-slate-700 flex-1 text-left">{opt.label}</span>
                  {religion === opt.value && <Check className="w-5 h-5 text-indigo-600" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-slate-800">Meet your companion</h2>
            <p className="text-center text-slate-500">Pick a friend to guide you on your journey.</p>
            
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(MASCOTS).map(([type, data]) => {
                const MComponent = data.component;
                const isSelected = mascot === type;
                return (
                  <button
                    key={type}
                    onClick={() => setMascot(type as MascotType)}
                    className={`relative p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 ${
                      isSelected
                        ? `border-indigo-600 ${data.color.replace('text-', 'bg-').replace('100', '50')} shadow-lg ring-2 ring-indigo-200`
                        : 'border-slate-100 bg-white hover:scale-105'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${data.color} bg-opacity-20`}>
                      <MComponent className={`w-10 h-10 ${data.color.split(' ')[1]}`} />
                    </div>
                    <span className="font-bold text-slate-700">{data.name}</span>
                    {isSelected && (
                      <div className="absolute top-3 right-3 bg-indigo-600 text-white p-1 rounded-full">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="w-full mt-8">
        <Button 
          fullWidth 
          onClick={handleNext}
          disabled={
            (step === 1 && !name) || 
            (step === 2 && !religion) || 
            (step === 3 && !mascot)
          }
        >
          {step === 3 ? "Start Journey" : "Continue"}
          {step !== 3 && <ArrowRight className="w-5 h-5" />}
        </Button>
      </div>
    </div>
  );
};