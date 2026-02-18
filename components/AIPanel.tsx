
import React, { useEffect, useState } from 'react';
import { Sparkles, Loader2, Quote } from 'lucide-react';
import { useApp } from '../App';
import { getHealthInsights } from '../services/geminiService';

export const AIPanel: React.FC = () => {
  const { state, t } = useApp();
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    if (!state.user) return;
    setLoading(true);
    const data = await getHealthInsights(
      state.user,
      state.steps,
      state.meals,
      state.vitals
    );
    setInsights(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl mb-6 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={100} />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={20} className="text-yellow-300" />
          <h3 className="font-bold text-lg">{t('ai_insights')}</h3>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="animate-spin" size={32} />
          </div>
        ) : insights ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed opacity-90">{insights.summary}</p>
            
            <div className="grid grid-cols-1 gap-3">
              <div className="bg-white/10 p-3 rounded-xl border border-white/20">
                <span className="text-[10px] uppercase font-bold text-yellow-300 tracking-wider">Nutrition Tip</span>
                <p className="text-xs mt-1">{insights.nutritionTip}</p>
              </div>
              <div className="bg-white/10 p-3 rounded-xl border border-white/20">
                <span className="text-[10px] uppercase font-bold text-green-300 tracking-wider">Activity Tip</span>
                <p className="text-xs mt-1">{insights.activityTip}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2">
              <Quote size={16} className="text-yellow-300 shrink-0" />
              <p className="text-xs italic opacity-80">{insights.quote}</p>
            </div>

            <button 
              onClick={fetchInsights}
              className="mt-4 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors"
            >
              Refresh Recommendations
            </button>
          </div>
        ) : (
          <p className="text-sm">Click to generate insights.</p>
        )}
      </div>
    </div>
  );
};
