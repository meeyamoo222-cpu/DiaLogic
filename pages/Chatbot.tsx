
import React, { useState, useEffect, useRef } from 'react';
import { SCENARIOS } from '../constants';
import { Scenario } from '../types';
import { getChatResponse, getWordAnalysis } from '../services/gemini';

const ChatbotPage: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string; translation?: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hoverWord, setHoverWord] = useState<{word: string, analysis: string} | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedScenario?.botSpeaksFirst && messages.length === 0) {
      setMessages([{ role: 'model', text: selectedScenario.initialMessage || '안녕하세요!' }]);
    }
  }, [selectedScenario]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !selectedScenario || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    const response = await getChatResponse(selectedScenario.title, selectedScenario.role, selectedScenario.level, messages, userMsg);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const handleWordHover = async (word: string) => {
    const cleanWord = word.replace(/[.?,!]/g, '');
    if (!cleanWord) return;
    setHoverWord({ word: cleanWord, analysis: 'Analyzing...' });
    const analysis = await getWordAnalysis(cleanWord);
    setHoverWord({ word: cleanWord, analysis });
  };

  if (!selectedScenario) {
    return (
      <div className="animate-fade-in pb-20 px-2 md:px-0">
        <header className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">AI Roleplay Scenarios</h2>
          <p className="text-gray-500 mt-2">Practice logic in real situations. Some scenarios start with the bot, others with YOU.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCENARIOS.map((s) => (
            <button key={s.id} onClick={() => setSelectedScenario(s)} className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-left relative overflow-hidden">
              {s.id === 'emergencies' && <div className="absolute top-0 right-0 bg-rose-500 text-white text-[8px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-widest">Critical</div>}
              <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">
                {s.id === 'store' ? '🏪' : s.id === 'friend-hangout' ? '🤝' : s.id === 'restaurant' ? '🍱' : s.id === 'directions' ? '🗺️' : '🚑'}
              </span>
              <h3 className="text-lg font-bold mb-1">{s.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{s.description}</p>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase">{s.level}</span>
                <span className="text-[10px] text-gray-300 font-black uppercase tracking-widest">{s.userInitiated ? 'You Start' : 'Bot Starts'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-16rem)] md:h-[calc(100vh-14rem)] flex flex-col animate-fade-in px-2 md:px-0">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => { setSelectedScenario(null); setMessages([]); }} className="text-indigo-600 font-bold text-sm bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-50 hover:bg-gray-50">← Change Scenario</button>
        <div className="text-center">
          <h2 className="font-bold text-gray-900 hidden md:block">{selectedScenario.title}</h2>
          <p className="text-[10px] text-gray-400 uppercase font-black">{selectedScenario.role} ({selectedScenario.level})</p>
        </div>
        <div className="w-24"></div>
      </div>

      <div className="flex-1 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 no-scrollbar">
          {messages.length === 0 && selectedScenario.userInitiated && (
            <div className="text-center py-20 opacity-30">
              <span className="text-6xl block mb-4">💬</span>
              <p className="font-black uppercase text-xs tracking-[0.2em]">Initiate conversation to start</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] md:max-w-[80%] ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-3xl rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-3xl rounded-tl-none'} p-4 md:p-6 shadow-sm relative animate-pop-in`}>
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {m.text.split(/(\s+)/).map((word, wi) => (
                    word.trim() ? (
                      <span 
                        key={wi} 
                        className={`korean-text text-base md:text-lg ${m.role === 'model' ? 'cursor-help hover:text-indigo-600 underline decoration-indigo-200' : ''}`}
                        onMouseEnter={() => m.role === 'model' && handleWordHover(word)}
                        onMouseLeave={() => setHoverWord(null)}
                      >
                        {word}
                      </span>
                    ) : <span key={wi}>{word}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {loading && <div className="text-[10px] text-indigo-400 animate-pulse font-black uppercase tracking-widest px-4">AI is logically thinking...</div>}
          <div ref={scrollRef} />
        </div>

        {hoverWord && (
          <div className="absolute top-4 right-4 md:right-8 w-64 md:w-80 bg-white/95 backdrop-blur shadow-2xl rounded-3xl border-2 border-indigo-100 p-6 z-50 animate-pop-in">
            <h5 className="font-black text-indigo-600 mb-2 text-xl">{hoverWord.word}</h5>
            <div className="text-xs text-gray-600 leading-relaxed max-h-40 overflow-y-auto no-scrollbar">{hoverWord.analysis}</div>
          </div>
        )}

        <div className="p-4 md:p-6 border-t border-gray-50 flex gap-2 items-center bg-white sticky bottom-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={selectedScenario.userInitiated ? "Say something to start..." : "Reply in Korean..."}
            className="flex-1 px-5 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm md:text-base border-none"
          />
          <button onClick={handleSend} disabled={loading || !input.trim()} className="bg-indigo-600 text-white w-14 h-14 md:w-auto md:px-8 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 transition-all hover:scale-105 disabled:opacity-30">
            <span className="md:hidden">➔</span>
            <span className="hidden md:inline">Send Logic</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
