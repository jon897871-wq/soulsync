import React, { useState, useEffect } from 'react';
import { UserProfile, ViewState, JournalEntry } from './types';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';
import { PrayerSession } from './components/PrayerSession';
import { ChallengeTracker } from './components/ChallengeTracker';
import { Profile } from './components/Profile';

const APP_STORAGE_KEY = 'soulsync_user_v1';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [view, setView] = useState<ViewState>('onboarding');

  // Load user from local storage
  useEffect(() => {
    const saved = localStorage.getItem(APP_STORAGE_KEY);
    if (saved) {
      setUser(JSON.parse(saved));
      setView('dashboard');
    }
  }, []);

  // Save user to local storage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(user));
    }
  }, [user]);

  const handleOnboardingComplete = (profile: Partial<UserProfile>) => {
    const newUser: UserProfile = {
      name: profile.name!,
      religion: profile.religion!,
      mascot: profile.mascot!,
      streak: 1,
      completedDays: [],
      isOnboarded: true,
      journal: []
    };
    setUser(newUser);
    setView('dashboard');
  };

  const handleSessionComplete = (entry: JournalEntry) => {
    if (!user) return;
    
    const today = new Date().toISOString().split('T')[0];
    const alreadyCompleted = user.completedDays.includes(today);

    // Update User State
    setUser(prev => {
        if (!prev) return null;
        return {
            ...prev,
            streak: alreadyCompleted ? prev.streak : prev.streak + 1,
            completedDays: alreadyCompleted ? prev.completedDays : [...prev.completedDays, today],
            journal: [...(prev.journal || []), entry] // Add entry to journal
        };
    });

    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem(APP_STORAGE_KEY);
    setUser(null);
    setView('onboarding');
  }

  return (
    <div className="w-full h-screen bg-slate-50 flex items-center justify-center overflow-hidden">
      {/* Mobile container - restricts width on desktop */}
      <div className="w-full h-full max-w-md bg-white shadow-2xl overflow-hidden relative sm:rounded-[2.5rem] sm:h-[90vh] sm:border-8 sm:border-slate-800">
        
        {/* Main Content Area */}
        <div className="h-full w-full overflow-hidden bg-slate-50/50">
          {view === 'onboarding' && (
            <Onboarding onComplete={handleOnboardingComplete} />
          )}

          {view === 'dashboard' && user && (
            <Dashboard user={user} onChangeView={setView} />
          )}

          {view === 'prayer' && user && (
            <PrayerSession 
                user={user} 
                onComplete={handleSessionComplete} 
                onBack={() => setView('dashboard')}
            />
          )}

          {view === 'challenge' && user && (
             <ChallengeTracker user={user} />
          )}

          {view === 'profile' && user && (
              <Profile user={user} onLogout={handleLogout} />
          )}
        </div>

        {/* Global Nav - Only show if onboarded and not in prayer session (immersive) */}
        {user && view !== 'onboarding' && view !== 'prayer' && (
          <Navigation currentView={view} onChangeView={setView} />
        )}
      </div>
    </div>
  );
};

export default App;