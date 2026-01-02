
import React, { useState, useEffect } from 'react';
import { DailyGoal, Tab } from '../types';
import { getDailyGoals } from '../services/gemini';

const ProfilePage: React.FC<{ onNavigate: (tab: Tab) => void }> = ({ onNavigate }) => {
  const [goals, setGoals] = useState<DailyGoal[]>([]);
  const [loading, setLoading] = useState(false);
  const [todayStr] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const saved = localStorage.getItem(`dialogic_goals_${todayStr}`);
    if (saved) {
      setGoals(JSON.parse(saved));
    } else {
      generateNewGoals();
    }
  }, [todayStr]);

  const generateNewGoals = async () => {
    setLoading(true);
    const newGoals = await getDailyGoals();
    setGoals(newGoals);
    localStorage.setItem(`dialogic_goals_${todayStr}`, JSON.stringify(newGoals));
    setLoading(false);
  };

  const toggleGoal = (index: number) => {
    const updated = [...goals];
    updated[index].completed = !updated[index].completed;
    setGoals(updated);
    localStorage.setItem(`dialogic_goals_${todayStr}`, JSON.stringify(updated));
  };

  return (
    <div className="animate-fade-in space-y-12 pb-20">
      <header className="px-2">
        <h2 className="text-3xl font-bold text-gray-900">Personal Scholar Hub</h2>
        <p className="text-gray-500 mt-2">Your logical daily checklist and learning tips.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-8 px-2">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-xl text-center">
            <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-black mx-auto mb-6 shadow-lg shadow-indigo-100">
              {goals.filter(g => g.completed).length}/{goals.length}
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-1">Scholar Status</h3>
            <p className="text-gray-400 text-xs mb-6 uppercase tracking-widest font-black">Today's Progress</p>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-8">
              <div 
                className="h-full bg-indigo-600 transition-all duration-700" 
                style={{ width: `${(goals.filter(g => g.completed).length / (goals.length || 1)) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-indigo-900 p-10 rounded-[2.5rem] text-white shadow-2xl space-y-6">
            <h3 className="text-xl font-black flex items-center gap-3">
              <span className="text-amber-400">💡</span> Scholar Tips
            </h3>
            <div className="space-y-4">
              <TipItem icon="📌" text='Use post-it notes around your house. Put "냉장고" on the fridge and "침대" on your bed.' />
              <TipItem icon="🗣️" text="Always read Hangeul aloud when you see it. Connecting sight to sound is essential for logic." />
              <TipItem icon="🎧" text="Engage with Korean media. Even passive listening to music helps your brain map tones." />
              <TipItem icon="📱" text="Try setting your phone's search language to Korean for 10 minutes a day." />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4 px-2">
          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative min-h-[500px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-gray-900">Today's Logic Missions</h3>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{todayStr}</span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-24 bg-gray-50 animate-pulse rounded-2xl" />)}
              </div>
            ) : (
              <div className="space-y-4">
                {goals.map((goal, idx) => (
                  <div 
                    key={idx}
                    onClick={() => onNavigate(goal.targetTab)}
                    className={`group flex items-center gap-4 md:gap-6 p-5 md:p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${
                      goal.completed ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-50 hover:border-indigo-100'
                    }`}
                  >
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleGoal(idx); }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all border-2 shrink-0 ${
                        goal.completed ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white border-gray-100 text-transparent hover:border-indigo-300'
                      }`}
                    >
                      {goal.completed ? '✓' : ''}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                          goal.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
                          goal.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' : 
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {goal.difficulty}
                        </span>
                      </div>
                      <p className={`font-bold text-sm md:text-base leading-tight transition-all ${goal.completed ? 'text-indigo-900 line-through opacity-50' : 'text-gray-800'}`}>
                        {goal.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const TipItem: React.FC<{icon: string, text: string}> = ({icon, text}) => (
  <div className="flex gap-4 group">
    <span className="text-xl shrink-0 group-hover:scale-125 transition-transform">{icon}</span>
    <p className="text-xs text-indigo-100 leading-relaxed font-medium">{text}</p>
  </div>
);

export default ProfilePage;
