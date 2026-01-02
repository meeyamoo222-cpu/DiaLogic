
import React from 'react';

const Home: React.FC<{ setTab: (t: any) => void }> = ({ setTab }) => {
  return (
    <div className="space-y-6 animate-fade-in pb-4">
      <section className="text-center py-10 md:py-16 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] text-white shadow-xl px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-2 tracking-tighter">Welcome to DiaLogic</h2>
          <p className="text-lg md:text-xl text-indigo-100 font-bold italic mb-6 leading-tight">"Mastering dialects with logic"</p>
          <p className="text-sm md:text-base text-indigo-200/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Efficiently learn Korean through pattern recognition. We break linguistic complexity into logical building blocks.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setTab('hangul')} className="bg-white text-indigo-700 px-8 py-3 rounded-2xl font-black hover:bg-indigo-50 transition-all shadow-lg text-sm">Start Learning</button>
            <button onClick={() => setTab('chat')} className="bg-indigo-500/30 backdrop-blur-md border border-white/20 px-8 py-3 rounded-2xl font-black hover:bg-indigo-500/40 transition-all text-sm">Chat with AI</button>
          </div>
        </div>
      </section>

      <section className="bg-white p-8 rounded-[3rem] border border-indigo-100 shadow-xl max-w-2xl mx-auto transform hover:scale-[1.01] transition-all group overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl group-hover:rotate-12 transition-transform">💡</div>
        <div className="relative z-10">
          <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-3 block">Logical Action of the Day</span>
          <h3 className="text-2xl font-black text-gray-900 mb-4">"Social Hierarchy & Audio-Visual Patterns"</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Korean logic isn't just vocabulary; it's a social map. Today, focus on how <span className="text-indigo-600 font-bold">social distance</span> dictates <span className="text-indigo-600 font-bold">verb endings</span>.
          </p>
          <div className="space-y-4">
            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
              <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">Recommended Daily Immersion</p>
              <ul className="text-xs space-y-3 text-indigo-900 font-medium">
                <li className="flex items-center gap-3"><span>🎧</span> <b>Podcast:</b> "Talk To Me In Korean - Level 1 Lessons" (Spotify). Excellent for foundational logic.</li>
                <li className="flex items-center gap-3"><span>📺</span> <b>YouTube:</b> "Korean Unnie" - Watch her videos on etiquette and slang logic.</li>
                <li className="flex items-center gap-3"><span>🎬</span> <b>K-Drama Logic:</b> Watch "Hospital Playlist" on Netflix. Observe how doctors switch from Formal (to patients) to Polite (to colleagues) and Banmal (to close friends).</li>
              </ul>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 bg-gray-50 p-4 rounded-2xl">
                <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Avoid</p>
                <p className="text-xs font-bold text-gray-700">Translating word-for-word in your head.</p>
              </div>
              <div className="flex-1 bg-gray-50 p-4 rounded-2xl">
                <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Target</p>
                <p className="text-xs font-bold text-gray-700">Notice the ending (다, 요, 어) and link it to the relationship.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-2">
        <FeatureCard icon="🧩" title="Logic-First" desc="Particles and nouns separated for total clarity." onClick={() => setTab('grammar')} />
        <FeatureCard icon="⚖️" title="Language" desc="Swap between Banmal, Polite, and Formal speech levels." onClick={() => setTab('levels')} />
        <FeatureCard icon="🤖" title="Context AI" desc="Real-world scenarios with pattern analysis." onClick={() => setTab('chat')} />
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{icon: string, title: string, desc: string, onClick: () => void}> = ({icon, title, desc, onClick}) => (
  <div onClick={onClick} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-lg font-black text-gray-900 mb-1">{title}</h3>
    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
  </div>
);

export default Home;
