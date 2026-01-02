
import React, { useState } from 'react';
import { getWritingMarking } from '../services/gemini';
import { LanguageLevel } from '../types';

const WritingPage: React.FC<{ onNavigate: (tab: any) => void }> = ({ onNavigate }) => {
  const [topic, setTopic] = useState('Diary Entry');
  const [setting, setSetting] = useState<LanguageLevel>('Polite');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showWarning, setShowWarning] = useState(false);

  const topics = ['Free Choice', 'Diary Entry', 'Animals', 'Hobbies', 'Favorite Things', 'Food', 'Story'];

  const handleMark = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    try {
      const data = await getWritingMarking(text, setting, topic);
      setResult(data);
    } catch { alert("Marking failed."); }
    setLoading(false);
  };

  return (
    <div className="animate-fade-in space-y-10 pb-20 relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Writing Studio</h2>
          <p className="text-gray-500 mt-2">Get expert logical corrections for your compositions.</p>
        </div>
        <button 
          onClick={() => setShowWarning(true)}
          className="bg-indigo-50 text-indigo-600 px-6 py-3 rounded-2xl font-black text-xs hover:bg-indigo-100 transition-all uppercase tracking-widest flex items-center gap-2"
        >
          <span>📖</span> Find Vocabulary
        </button>
      </header>

      {showWarning && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white max-w-sm w-full rounded-[2.5rem] p-8 shadow-2xl animate-pop-in text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">⚠️</div>
            <h3 className="text-xl font-black text-gray-900 mb-2">Wait!</h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-6">
              Your writing <span className="text-rose-500 font-bold">won't save</span> if you leave. Copy your text first!
            </p>
            <div className="flex flex-col gap-2">
              <button onClick={() => onNavigate('flashcards')} className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest">Flashcards 🗂️</button>
              <button onClick={() => setShowWarning(false)} className="w-full py-3 bg-gray-50 text-gray-400 rounded-xl font-black uppercase text-[10px] tracking-widest">Stay ✍️</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Topic</label>
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full p-3 rounded-xl bg-gray-50 border-none font-bold text-sm">
                  {topics.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Level</label>
                <div className="flex p-1 bg-gray-50 rounded-xl">
                  {(['Banmal', 'Polite', 'Formal'] as LanguageLevel[]).map(l => (
                    <button key={l} onClick={() => setSetting(l)} className={`flex-1 py-2 text-[8px] font-black rounded-lg transition-all ${setting === l ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}>{l}</button>
                  ))}
                </div>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Write your ${topic.toLowerCase()}...`}
              className="w-full h-80 p-6 rounded-[1.5rem] bg-gray-50 border-none text-base leading-relaxed korean-text outline-none"
            />

            <button onClick={handleMark} disabled={loading || !text.trim()} className="w-full mt-6 bg-indigo-600 text-white py-4 rounded-2xl font-black text-sm hover:bg-indigo-700 disabled:bg-gray-200">
              {loading ? 'Analyzing...' : '✨ Get Logic Feedback'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          {result ? (
            <div className="space-y-6 animate-slide-up">
              <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
                <h4 className="text-green-800 font-black text-xs mb-2">FEEDBACK</h4>
                <p className="text-green-700 text-xs leading-relaxed">{result.feedback}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <h4 className="font-black text-[10px] text-gray-400 mb-4 uppercase">Expert Version</h4>
                <p className="text-lg font-bold text-indigo-600 korean-text">{result.correctedText}</p>
                <div className="mt-6 pt-6 border-t border-gray-50">
                  <h5 className="text-[9px] font-black uppercase text-rose-400 mb-1">Improvement</h5>
                  <p className="text-gray-600 text-[11px] leading-relaxed">{result.improvement}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] border-2 border-dashed border-gray-100 rounded-[2.5rem] flex items-center justify-center text-gray-300">
              <p className="font-bold text-sm">Write to see AI marks.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WritingPage;
