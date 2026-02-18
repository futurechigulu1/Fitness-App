
import React, { useState } from 'react';
import { useApp } from '../App';
import { MealType } from '../types';

export const StepForm: React.FC = () => {
  const { setState, t } = useApp();
  const [steps, setSteps] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    const newSteps = parseInt(steps);
    if (isNaN(newSteps)) return;

    setState(prev => {
      const existing = prev.steps.find(s => s.date === today);
      if (existing) {
        return {
          ...prev,
          steps: prev.steps.map(s => s.date === today ? { ...s, steps: newSteps } : s)
        };
      }
      return {
        ...prev,
        steps: [...prev.steps, { id: Math.random().toString(), userId: '1', date: today, steps: newSteps }]
      };
    });
    setSteps('');
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800 mb-6">
      <h3 className="text-lg font-bold mb-4">{t('enter_steps')}</h3>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input 
          type="number" 
          placeholder="e.g. 10000" 
          className="flex-1 p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
          value={steps}
          onChange={e => setSteps(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-6 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          {t('save')}
        </button>
      </form>
    </div>
  );
};

export const VitalsForm: React.FC = () => {
  const { state, setState, t } = useApp();
  const [formData, setFormData] = useState({
    heartRate: '',
    bloodPressure: '',
    sleepHours: '',
    weight: state.user?.weight.toString() || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog = {
      id: Math.random().toString(),
      userId: '1',
      date: new Date().toISOString().split('T')[0],
      heartRate: parseInt(formData.heartRate) || 70,
      bloodPressure: formData.bloodPressure || '120/80',
      sleepHours: parseFloat(formData.sleepHours) || 8,
      weight: parseFloat(formData.weight) || (state.user?.weight || 0)
    };
    setState(prev => ({ 
      ...prev, 
      vitals: [...prev.vitals, newLog],
      user: prev.user ? { ...prev.user, weight: newLog.weight } : prev.user
    }));
    setFormData({ heartRate: '', bloodPressure: '', sleepHours: '', weight: state.user?.weight.toString() || '' });
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800 mb-6">
      <h3 className="text-lg font-bold mb-4">{t('log_vitals')}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium">{t('heart_rate')}</label>
            <input 
              type="number" placeholder="72" 
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              value={formData.heartRate}
              onChange={e => setFormData({ ...formData, heartRate: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium">{t('blood_pressure')}</label>
            <input 
              type="text" placeholder="120/80" 
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              value={formData.bloodPressure}
              onChange={e => setFormData({ ...formData, bloodPressure: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium">{t('sleep_hours')}</label>
            <input 
              type="number" step="0.5" placeholder="8.0" 
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              value={formData.sleepHours}
              onChange={e => setFormData({ ...formData, sleepHours: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium">{t('weight')}</label>
            <input 
              type="number" step="0.1" placeholder="75.0" 
              className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
              value={formData.weight}
              onChange={e => setFormData({ ...formData, weight: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          {t('save')}
        </button>
      </form>
    </div>
  );
};

export const MealForm: React.FC = () => {
  const { setState, t } = useApp();
  const [formData, setFormData] = useState({
    mealType: MealType.BREAKFAST,
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMeal = {
      id: Math.random().toString(36).substr(2, 9),
      userId: '1',
      date: new Date().toISOString().split('T')[0],
      mealType: formData.mealType,
      calories: parseInt(formData.calories) || 0,
      protein: parseFloat(formData.protein) || 0,
      carbs: parseFloat(formData.carbs) || 0,
      fats: parseFloat(formData.fats) || 0
    };
    setState(prev => ({ ...prev, meals: [...prev.meals, newMeal] }));
    setFormData({ mealType: MealType.BREAKFAST, calories: '', protein: '', carbs: '', fats: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800 mb-6">
      <h3 className="text-lg font-bold mb-4">{t('meals')}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select 
          className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
          value={formData.mealType}
          onChange={e => setFormData({ ...formData, mealType: e.target.value as MealType })}
        >
          {Object.values(MealType).map(type => (
            <option key={type} value={type}>{type.toUpperCase()}</option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-4">
          <input 
            type="number" placeholder="Calories" 
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            value={formData.calories}
            onChange={e => setFormData({ ...formData, calories: e.target.value })}
          />
          <input 
            type="number" placeholder="Protein (g)" 
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            value={formData.protein}
            onChange={e => setFormData({ ...formData, protein: e.target.value })}
          />
          <input 
            type="number" placeholder="Carbs (g)" 
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            value={formData.carbs}
            onChange={e => setFormData({ ...formData, carbs: e.target.value })}
          />
          <input 
            type="number" placeholder="Fats (g)" 
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            value={formData.fats}
            onChange={e => setFormData({ ...formData, fats: e.target.value })}
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          {t('save')}
        </button>
      </form>
    </div>
  );
};

export const WaterTracker: React.FC = () => {
  const { state, setState, t } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const todayWater = state.water.find(w => w.date === today);

  const updateWater = (delta: number) => {
    const currentGlasses = todayWater ? todayWater.glasses : 0;
    const nextGlasses = Math.max(0, currentGlasses + delta);
    
    if (todayWater) {
      setState(prev => ({
        ...prev,
        water: prev.water.map(w => w.date === today ? { ...w, glasses: nextGlasses } : w)
      }));
    } else {
      setState(prev => ({
        ...prev,
        water: [...prev.water, { id: Date.now().toString(), userId: '1', date: today, glasses: nextGlasses }]
      }));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
      <h3 className="text-lg font-bold mb-4">{t('water')}</h3>
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-gray-100 dark:text-gray-800" />
            <circle 
              cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" 
              strokeDasharray={440} strokeDashoffset={440 - (440 * (Math.min(todayWater?.glasses || 0, 12) / 12))}
              className="text-blue-500 transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">{todayWater?.glasses || 0}</span>
            <span className="text-xs text-gray-500 uppercase">Glasses</span>
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => updateWater(-1)} className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center font-bold text-xl">-</button>
          <button onClick={() => updateWater(1)} className="w-24 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold">Add Glass</button>
          <button onClick={() => updateWater(1)} className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center font-bold text-xl">+</button>
        </div>
      </div>
    </div>
  );
};
