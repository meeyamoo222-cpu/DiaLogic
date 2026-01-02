
import React, { useState } from 'react';
import { detectAndTranslateLevel } from '../services/gemini';

const LanguageLevelsPage: React.FC = () => {
  const [exerciseText, setExerciseText] = useState('');
  const [result, setResult] = useState<{currentLevel: string, translations: Record<string, string>} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTransform = async () => {
    if (!exerciseText.trim()) return;
    setLoading(true);
    try {
      const data = await detectAndTranslateLevel(exerciseText);
      setResult(data);
    } catch { alert("Failed to transform levels."); }
    setLoading(false);
  };

  return (
    <div className="space-y-12 pb-20 animate-fade-in">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">Politeness Master</h2>
        <p className="text-gray-500 mt-2">Instantly convert sentences between speech levels.</p>
      </header>

      <section className="bg-indigo-900 rounded-[2.5rem] p-12 text-white shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl">⚖️</div>
        <div className="relative z-10">
          <h3 className="text-2xl font-black mb-2">Transform Challenge</h3>
          <p className="text-indigo-200 mb-8 max-w-md">Enter any sentence. We'll tell you its current level and show you the alternatives.</p>
          
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input 
              value={exerciseText} 
              onChange={(e) => setExerciseText(e.target.value)}
              className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/30 text-lg outline-none focus:ring-2 ring-indigo-400" 
              placeholder="e.g. 밥을 먹어요" 
            />
            <button onClick={handleTransform} disabled={loading} className="bg-white text-indigo-900 px-10 py-4 rounded-2xl font-black hover:bg-indigo-50 transition-all disabled:bg-indigo-300">
              {loading ? 'Analyzing...' : 'Transform'}
            </button>
          </div>

          {result && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
              {['Banmal', 'Polite', 'Formal'].map((l) => (
                <div key={l} className={`p-6 rounded-3xl border ${result.currentLevel.toLowerCase().includes(l.toLowerCase()) ? 'bg-white/20 border-white/40' : 'bg-white/5 border-white/10'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest">{l}</span>
                    {result.currentLevel.toLowerCase().includes(l.toLowerCase()) && <span className="bg-green-400 text-green-900 px-2 py-0.5 rounded text-[8px] font-black">CURRENT</span>}
                  </div>
                  <p className="text-lg font-bold korean-text">{result.translations[l] || result.translations[l.toLowerCase()] || '-'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <LevelInfo title="Banmal" desc="Informal. Use with kids or close friends." example="가" target="Friends/Family" />
        <LevelInfo title="Polite" desc="The standard everyday form for strangers." example="가요" target="Daily Life" />
        <LevelInfo title="Formal" desc="Highest respect. Used in military/business." example="갑니다" target="Bosses/News" />
      </div>

      <section className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm">
        <h3 className="text-3xl font-black text-gray-900 mb-8">Social Etiquette & Titles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h4 className="text-indigo-600 font-black uppercase text-xs tracking-[0.2em]">Respectful Endings</h4>
            <div className="space-y-4">
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <p className="font-bold text-gray-800 mb-2">씨 (-ssi)</p>
                <p className="text-sm text-gray-600 leading-relaxed">Attached to a peer's full name or first name. Polite but shows some social distance. Never use on your own name!</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <p className="font-bold text-gray-800 mb-2">님 (-nim)</p>
                <p className="text-sm text-gray-600 leading-relaxed">Higher level of respect. Used with titles (e.g., 선생님 - Teacher) or with names in professional settings.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-rose-600 font-black uppercase text-xs tracking-[0.2em]">Addressing Others</h4>
            <ul className="space-y-4 text-sm font-medium text-gray-700">
              <li className="flex gap-4">
                <span className="text-xl">🙇‍♂️</span>
                <span><b>Bowing:</b> Always bow when saying hello/goodbye to anyone older or higher in status. The deeper the bow, the more respect.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-xl">🏢</span>
                <span><b>Bosses/Seniors:</b> Always use Formal or Polite speech. Use their Title + 님 (e.g., 부장님 - Manager).</span>
              </li>
              <li className="flex gap-4">
                <span className="text-xl">👶</span>
                <span><b>Siblings/Friends:</b> Use Banmal (Informal) if you are very close. If they are older, even by a year, use Oppa/Hyung/Unni/Noona.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-xl">🤝</span>
                <span><b>Two Hands:</b> Use two hands when giving or receiving something from someone older. It's a key logical sign of respect.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

const LevelInfo: React.FC<{title: string, desc: string, example: string, target: string}> = ({title, desc, example, target}) => (
  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
    <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
    <p className="text-sm text-gray-500 mb-4">{desc}</p>
    <div className="bg-gray-50 p-4 rounded-2xl mb-4">
      <p className="text-[10px] font-black text-indigo-400 uppercase mb-1">Example</p>
      <p className="text-2xl font-black text-indigo-600 korean-text">{example}</p>
    </div>
    <p className="text-[10px] font-black text-gray-300 uppercase">Best for</p>
    <p className="text-sm font-bold text-gray-700">{target}</p>
  </div>
);

export default LanguageLevelsPage;
