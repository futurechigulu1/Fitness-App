
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line
} from 'recharts';
// Added Activity to the lucide-react imports
import { Zap, Droplet, Flame, ArrowUp, Activity } from 'lucide-react';
import { useApp } from '../App';

export const Dashboard: React.FC = () => {
  const { state, t } = useApp();

  const todaySteps = state.steps.find(s => s.date === new Date().toISOString().split('T')[0])?.steps || 0;
  const todayWater = state.water.find(w => w.date === new Date().toISOString().split('T')[0])?.glasses || 0;
  const todayCalories = state.meals.filter(m => m.date === new Date().toISOString().split('T')[0]).reduce((acc, curr) => acc + curr.calories, 0);

  const stepProgress = Math.min((todaySteps / 10000) * 100, 100);
  const waterProgress = Math.min((todayWater / 12) * 100, 100);
  const calProgress = Math.min((todayCalories / 2500) * 100, 100);

  const bmi = state.user ? (state.user.weight / Math.pow(state.user.height / 100, 2)).toFixed(1) : '0.0';

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return "Underweight";
    if (val < 25) return "Healthy";
    if (val < 30) return "Overweight";
    return "Obese";
  };

  const stepHistory = state.steps.slice(-7).map(s => ({
    name: s.date.slice(5),
    steps: s.steps
  }));

  const weightHistory = state.vitals.slice(-7).map(v => ({
    name: v.date.slice(5),
    weight: v.weight
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t('daily_summary')}</h2>
          <p className="text-sm text-gray-500">{new Date().toDateString()}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border dark:border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-yellow-500" size={18} />
            <span className="text-sm font-medium">{t('total_steps')}</span>
          </div>
          <div className="text-2xl font-bold">{todaySteps.toLocaleString()}</div>
          <div className="mt-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-yellow-500 h-full transition-all" style={{ width: `${stepProgress}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border dark:border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="text-orange-500" size={18} />
            <span className="text-sm font-medium">{t('calories')}</span>
          </div>
          <div className="text-2xl font-bold">{todayCalories}</div>
          <div className="mt-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-orange-500 h-full transition-all" style={{ width: `${calProgress}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border dark:border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Droplet className="text-blue-500" size={18} />
            <span className="text-sm font-medium">{t('water')}</span>
          </div>
          <div className="text-2xl font-bold">{todayWater}/12</div>
          <div className="mt-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-blue-500 h-full transition-all" style={{ width: `${waterProgress}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border dark:border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="text-green-500" size={18} />
            <span className="text-sm font-medium">BMI</span>
          </div>
          <div className="text-2xl font-bold">{bmi}</div>
          <span className="text-[10px] text-green-500 font-bold uppercase">{getBmiCategory(parseFloat(bmi))}</span>
        </div>
      </div>

      {/* Weekly Steps Chart */}
      <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border dark:border-gray-800">
        <h3 className="text-sm font-semibold mb-4 text-gray-500 uppercase tracking-wider">Weekly Activity</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stepHistory}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="steps" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weight Trend Chart */}
      <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border dark:border-gray-800">
        <h3 className="text-sm font-semibold mb-4 text-gray-500 uppercase tracking-wider">Weight Trends</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightHistory}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
              <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
