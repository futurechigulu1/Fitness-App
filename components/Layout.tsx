
import React from 'react';
import { 
  Activity, 
  Home, 
  Utensils, 
  Droplets, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Globe,
  Heart
} from 'lucide-react';
import { useApp } from '../App';
import { Language } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, setState, t } = useApp();

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
    document.documentElement.classList.toggle('dark');
  };

  const setLang = (lang: Language) => {
    setState(prev => ({ ...prev, language: lang }));
  };

  const NavItem = ({ icon: Icon, label, id }: any) => {
    const active = state.currentTab === id;
    return (
      <button 
        onClick={() => setState(prev => ({ ...prev, currentTab: id }))}
        className={`flex flex-col items-center p-2 rounded-xl transition-all ${
          active ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <Icon size={20} />
        <span className="text-[10px] mt-1 font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className={`min-h-screen ${state.theme === 'dark' ? 'dark bg-gray-950 text-white' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 w-full glass border-b dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Activity size={20} />
          </div>
          <h1 className="font-bold text-lg tracking-tight">FitStream</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <button onClick={() => setLang('en')} className={`text-xs px-2 py-1 rounded ${state.language === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>EN</button>
            <button onClick={() => setLang('ch')} className={`text-xs px-2 py-1 rounded ${state.language === 'ch' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>CH</button>
            <button onClick={() => setLang('ct')} className={`text-xs px-2 py-1 rounded ${state.language === 'ct' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>CT</button>
          </div>
          <button onClick={toggleTheme} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full">
            {state.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 pt-4 px-4 max-w-lg mx-auto">
        {children}
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 glass border-t dark:border-gray-800 px-6 py-2 pb-6 flex justify-between items-center z-50">
        <NavItem id="dashboard" icon={Home} label={t('dashboard')} />
        <NavItem id="meals" icon={Utensils} label={t('meals')} />
        <NavItem id="water" icon={Droplets} label={t('water')} />
        <NavItem id="vitals" icon={Heart} label={t('vitals')} />
        <NavItem id="profile" icon={Settings} label={t('settings')} />
      </nav>
    </div>
  );
};
