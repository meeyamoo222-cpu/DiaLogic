
import React, { useState } from 'react';
import { getLyricBreakdown } from '../services/gemini';

const CultureCornerPage: React.FC = () => {
  const [koreanInput, setKoreanInput] = useState('');
  const [selfTranslation, setSelfTranslation] = useState('');
  const [officialTranslation, setOfficialTranslation] = useState('');
  const [breakdown, setBreakdown] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!koreanInput.trim()) return;
    setAnalyzing(true);
    const res = await getLyricBreakdown(koreanInput);
    setBreakdown(res);
    setAnalyzing(false);
  };

  return (
    <div className="animate-fade-in space-y-16 pb-20 px-2 md:px-0">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">Culture & History</h2>
        <p className="text-gray-500 mt-2">The logical heart of Korea: Past, customs, and survival.</p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-indigo-600 p-8 md:p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
            <h3 className="text-2xl font-black mb-4">Why Learn Culture?</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6">
              Language is a reflection of a people's logical priorities. In Korea, respect and group harmony are the core filters. Without understanding <span className="font-bold text-white italic">"Nunchi"</span> (situational awareness) or the logic of hierarchy, your grammar will always feel unnatural.
            </p>
            <a href="https://www.museum.go.kr/site/eng/home" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all">
              🏛️ Visit National Museum of Korea (English)
            </a>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden relative">
            <h3 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
              <span>🤝</span> Social Etiquette Logic
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <EtiquetteItem title="Receiving Gifts" desc="Always use TWO hands to receive a gift. It signifies that your full attention and respect are directed at the giver. Avoid opening gifts in front of the giver unless invited to do so." />
              <EtiquetteItem title="Pouring Wine/Drinks" desc="Never pour your own drink in a social setting. When someone pours for you, hold your cup with two hands. When pouring for a senior, support your pouring arm at the wrist or elbow with your other hand." />
              <EtiquetteItem title="Drinking Modesty" desc="When drinking alcohol in front of an elder or senior, slightly turn your head and body away to take the sip. This hides the act of consumption as a sign of modesty and respect." />
              <EtiquetteItem title="Removing Shoes" desc="Logical hygiene: Always remove shoes before entering a home or traditional restaurant. This maintains the purity of the living floor, where people traditionally sit and sleep." />
            </div>
          </div>

          <div className="bg-rose-600 p-8 md:p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl">🚑</div>
            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">🚨 Emergency Logistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center">
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase mb-1">Police</p>
                <p className="text-2xl font-black">112</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase mb-1">Ambulance</p>
                <p className="text-2xl font-black">119</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase mb-1">Medical</p>
                <p className="text-2xl font-black">1339</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase mb-1">Tourism</p>
                <p className="text-2xl font-black">1330</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-gray-100 shadow-xl">
            <h3 className="text-2xl font-black text-gray-900 mb-6">Korean text breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">1. Korean Text</label>
                <textarea value={koreanInput} onChange={(e) => setKoreanInput(e.target.value)} placeholder="Enter Korean text here..." className="w-full h-40 p-4 bg-gray-50 rounded-2xl text-xs korean-text border-none focus:ring-2 ring-indigo-500" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">2. Your Logic</label>
                <textarea value={selfTranslation} onChange={(e) => setSelfTranslation(e.target.value)} placeholder="Try translating..." className="w-full h-40 p-4 bg-gray-50 rounded-2xl text-xs border-none focus:ring-2 ring-indigo-500" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">3. Reference</label>
                <textarea value={officialTranslation} onChange={(e) => setOfficialTranslation(e.target.value)} placeholder="Official translation..." className="w-full h-40 p-4 bg-gray-50 rounded-2xl text-xs border-none focus:ring-2 ring-indigo-500" />
              </div>
            </div>
            <button onClick={handleAnalyze} disabled={analyzing || !koreanInput.trim()} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100">
              {analyzing ? 'Analyzing...' : '✨ Get AI Logical Breakdown'}
            </button>
            {breakdown && (
              <div className="mt-8 p-6 bg-indigo-50 rounded-3xl border border-indigo-100 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap animate-slide-up">
                {breakdown}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-rose-500">📜</span> Historical Context
            </h3>
            <div className="space-y-6">
              <HistoricalItem title="King Sejong" desc="Designed Hangeul so everyone could read." />
              <HistoricalItem title="The Miracle on the Han" desc="Rapid economic growth logic post-war." />
              <HistoricalItem title="Yi Sun-sin" desc="Naval hero using logical 'Turtle Ships'." />
              <HistoricalItem title="Gyeongbokgung" desc="Main royal palace of the Joseon dynasty, representing Confucian architectural logic." />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const EtiquetteItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="space-y-2">
    <h4 className="font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">{title}</h4>
    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const HistoricalItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-indigo-100 hover:bg-white transition-all">
    <h4 className="font-bold text-gray-800 text-sm mb-1">{title}</h4>
    <p className="text-[10px] text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

export default CultureCornerPage;
