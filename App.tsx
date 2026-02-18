
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Goal, ActivityLevel, Language } from './types';
import { translations } from './i18n';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { AIPanel } from './components/AIPanel';
import { MealForm, WaterTracker, StepForm, VitalsForm } from './components/ActivityForms';
import { User, Activity, Heart, Info, LogIn, Edit, Check } from 'lucide-react';

const AppContext = createContext<{
  state: AppState & { currentTab: string };
  setState: React.Dispatch<React.SetStateAction<AppState & { currentTab: string }>>;
  t: (key: string) => string;
} | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

const INITIAL_STATE: AppState & { currentTab: string } = {
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    height: 175,
    weight: 78,
    goal: Goal.MAINTAIN,
    activityLevel: ActivityLevel.MODERATE
  },
  steps: [
    { id: '1', userId: '1', date: '2023-10-01', steps: 8000 },
    { id: '2', userId: '1', date: '2023-10-02', steps: 12000 },
    { id: '3', userId: '1', date: '2023-10-03', steps: 5000 },
    { id: '4', userId: '1', date: new Date().toISOString().split('T')[0], steps: 9420 }
  ],
  meals: [],
  vitals: [
    { id: '1', userId: '1', date: '2023-10-01', weight: 80, heartRate: 72, bloodPressure: '120/80', sleepHours: 7.5 },
    { id: '2', userId: '1', date: '2023-10-02', weight: 79.5, heartRate: 70, bloodPressure: '118/78', sleepHours: 8 },
    { id: '3', userId: '1', date: '2023-10-03', weight: 79, heartRate: 75, bloodPressure: '122/82', sleepHours: 6.5 },
    { id: '4', userId: '1', date: new Date().toISOString().split('T')[0], weight: 78, heartRate: 71, bloodPressure: '119/79', sleepHours: 7.2 }
  ],
  water: [],
  language: 'en',
  theme: 'light',
  currentTab: 'dashboard'
};

const App: React.FC = () => {
  const [state, setState] = useState(INITIAL_STATE);
  const [isAuth, setIsAuth] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState(state.user!);

  const t = (key: string) => translations[state.language][key] || key;

  useEffect(() => {
    if (state.user) setProfileForm(state.user);
  }, [state.user]);

  const handleProfileUpdate = () => {
    setState(prev => ({ ...prev, user: profileForm }));
    setEditingProfile(false);
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center p-6 text-white text-center">
        <Activity size={80} className="mb-8" />
        <h1 className="text-4xl font-black mb-4">FitStream Pro</h1>
        <p className="mb-12 opacity-80 max-w-xs">Production-Ready Fitness Tracking Ecosystem.</p>
        <div className="w-full max-w-xs space-y-4">
          <button 
            onClick={() => setIsAuth(true)}
            className="w-full bg-white text-blue-600 p-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2"
          >
            <LogIn size={20} /> Login
          </button>
          <button 
            onClick={() => setIsAuth(true)}
            className="w-full bg-blue-500 text-white p-4 rounded-2xl font-bold border border-blue-400/30 flex items-center justify-center gap-2"
          >
            Create Account
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (state.currentTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <AIPanel />
            <StepForm />
            <Dashboard />
          </div>
        );
      case 'meals':
        return (
          <div className="space-y-6">
            <MealForm />
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border dark:border-gray-800">
              <h3 className="font-bold mb-4">Recent Logs</h3>
              {state.meals.length === 0 ? (
                <p className="text-gray-500 text-sm">No meals logged today.</p>
              ) : (
                <div className="space-y-3">
                  {state.meals.slice().reverse().map(m => (
                    <div key={m.id} className="flex justify-between items-center border-b dark:border-gray-800 pb-2">
                      <div>
                        <p className="font-medium capitalize">{m.mealType}</p>
                        <p className="text-[10px] text-gray-500">P: {m.protein}g | C: {m.carbs}g | F: {m.fats}g</p>
                      </div>
                      <span className="font-bold text-orange-500">{m.calories} kcal</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      case 'water':
        return <WaterTracker />;
      case 'vitals':
        return (
          <div className="space-y-6">
            <VitalsForm />
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
              <h3 className="text-lg font-bold mb-4">{t('vitals')}</h3>
              <div className="grid grid-cols-1 gap-4">
                {state.vitals.slice(-3).reverse().map(v => (
                  <div key={v.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 font-bold">{v.date}</span>
                      <span className="text-xs font-bold px-2 py-0.5 bg-blue-100 text-blue-600 rounded">{v.weight} kg</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase text-gray-400">Heart</span>
                        <span className="font-bold text-red-500">{v.heartRate}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase text-gray-400">BP</span>
                        <span className="font-bold">{v.bloodPressure}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase text-gray-400">Sleep</span>
                        <span className="font-bold text-blue-500">{v.sleepHours}h</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Dashboard />
          </div>
        );
      case 'profile':
        return (
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-2xl uppercase">
                  {state.user?.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{state.user?.name}</h3>
                  <p className="text-sm text-gray-500">{state.user?.email}</p>
                </div>
              </div>
              <button 
                onClick={() => setEditingProfile(!editingProfile)}
                className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-blue-600"
              >
                {editingProfile ? <Check onClick={handleProfileUpdate} /> : <Edit size={20} />}
              </button>
            </div>
            
            <div className="space-y-4">
              {editingProfile ? (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">{t('height')}</label>
                    <input 
                      type="number" className="w-full p-3 bg-gray-50 dark:bg-gray-800 rounded-xl outline-none"
                      value={profileForm.height}
                      onChange={e => setProfileForm({ ...profileForm, height: parseFloat(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">{t('weight')}</label>
                    <input 
                      type="number" className="w-full p-3 bg-gray-50 dark:bg-gray-800 rounded-xl outline-none"
                      value={profileForm.weight}
                      onChange={e => setProfileForm({ ...profileForm, weight: parseFloat(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">{t('goal')}</label>
                    <select 
                      className="w-full p-3 bg-gray-50 dark:bg-gray-800 rounded-xl outline-none"
                      value={profileForm.goal}
                      onChange={e => setProfileForm({ ...profileForm, goal: e.target.value as Goal })}
                    >
                      <option value={Goal.LOSE}>{t('lose')}</option>
                      <option value={Goal.MAINTAIN}>{t('maintain')}</option>
                      <option value={Goal.GAIN}>{t('gain')}</option>
                    </select>
                  </div>
                  <button onClick={handleProfileUpdate} className="w-full bg-blue-600 text-white p-3 rounded-xl font-bold">
                    {t('update_profile')}
                  </button>
                </>
              ) : (
                <>
                  <div className="flex justify-between py-3 border-b dark:border-gray-800">
                    <span className="text-gray-500">{t('height')}</span>
                    <span className="font-medium">{state.user?.height} cm</span>
                  </div>
                  <div className="flex justify-between py-3 border-b dark:border-gray-800">
                    <span className="text-gray-500">{t('weight')}</span>
                    <span className="font-medium">{state.user?.weight} kg</span>
                  </div>
                  <div className="flex justify-between py-3 border-b dark:border-gray-800">
                    <span className="text-gray-500">{t('goal')}</span>
                    <span className="font-medium capitalize">{state.user?.goal}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b dark:border-gray-800">
                    <span className="text-gray-500">{t('activity_level')}</span>
                    <span className="font-medium capitalize">{state.user?.activityLevel}</span>
                  </div>
                </>
              )}
            </div>
            
            <button 
              onClick={() => setIsAuth(false)}
              className="mt-8 w-full bg-red-50 text-red-600 p-3 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              Log Out
            </button>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppContext.Provider value={{ state, setState, t }}>
      <Layout>
        {renderContent()}
      </Layout>
    </AppContext.Provider>
  );
};

export default App;
