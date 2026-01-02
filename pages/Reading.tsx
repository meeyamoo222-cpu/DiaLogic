
import React, { useState } from 'react';
import { READING_TEXTS } from '../constants';
import { generateStory, getWordAnalysis } from '../services/gemini';
import { ReadingText } from '../types';

const ReadingPage: React.FC = () => {
  const [selectedText, setSelectedText] = useState<ReadingText | null>(null);
  const [showEnglish, setShowEnglish] = useState(false);
  const [genDifficulty, setGenDifficulty] = useState('Beginner');
  const [generating, setGenerating] = useState(false);
  const [hoverWord, setHoverWord] = useState<{word: string, analysis: string} | null>(null);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const story = await generateStory(genDifficulty);
      setSelectedText({ id: 'gen-' + Date.now(), ...story, category: 'Story', difficulty: genDifficulty as any });
      setShowEnglish(false);
    } catch { alert("Failed to generate story."); }
    setGenerating(false);
  };

  const handleWordClick = async (word: string) => {
    const cleanWord = word.replace(/[.?,!\n\r]/g, '');
    if (!cleanWord || cleanWord.length < 1) return;
    
    if (hoverWord?.word === cleanWord) {
      setHoverWord(null);
      return;
    }

    setHoverWord({ word: cleanWord, analysis: 'Analyzing roots...' });
    const analysis = await getWordAnalysis(cleanWord);
    setHoverWord({ word: cleanWord, analysis });
  };

  return (
    <div className="animate-fade-in pb-20 relative px-2 md:px-0">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Reading Room</h2>
          <p className="text-gray-500 mt-2 text-sm">Focus on lexical patterns and context. Advanced stories feature complex logical structures.</p>
        </div>
        
        <div className="bg-white p-3 md:p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-wrap items-center gap-3 md:gap-4">
          <select value={genDifficulty} onChange={(e) => setGenDifficulty(e.target.value)} className="bg-gray-50 px-3 py-2 rounded-xl text-xs font-bold border-none focus:ring-2 ring-indigo-500">
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <button 
            onClick={handleGenerate} 
            disabled={generating}
            className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-bold text-xs hover:bg-indigo-700 transition-all disabled:bg-gray-200"
          >
            {generating ? 'Writing...' : '✨ AI Story Generator'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4 max-h-[600px] overflow-y-auto pr-2 no-scrollbar order-2 lg:order-1">
          {READING_TEXTS.map((t) => (
            <button
              key={t.id}
              onClick={() => { setSelectedText(t); setShowEnglish(false); setHoverWord(null); }}
              className={`w-full text-left p-6 rounded-3xl border transition-all ${
                selectedText?.id === t.id ? 'bg-indigo-600 text-white border-indigo-700 shadow-lg shadow-indigo-100' : 'bg-white border-gray-100 hover:border-gray-200 text-gray-800'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${selectedText?.id === t.id ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                  {t.difficulty}
                </span>
                <span className={`text-[9px] font-black uppercase ${selectedText?.id === t.id ? 'text-indigo-200' : 'text-gray-400'}`}>{t.category}</span>
              </div>
              <h4 className="font-bold text-sm md:text-base">{t.title}</h4>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 order-1 lg:order-2">
          {selectedText ? (
            <div className="bg-white rounded-[3rem] p-6 md:p-10 border border-gray-100 shadow-xl min-h-[500px] relative">
              <div className="flex justify-between items-start mb-10">
                <h3 className="text-2xl md:text-3xl font-black text-gray-900 max-w-lg">{selectedText.title}</h3>
                <button 
                  onClick={() => setShowEnglish(!showEnglish)}
                  className={`px-4 md:px-6 py-2 md:py-3 rounded-2xl text-[10px] md:text-xs font-black transition-all ${showEnglish ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}
                >
                  {showEnglish ? 'Hide English' : 'Show English'}
                </button>
              </div>

              <div className="space-y-12">
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">Logic Practice (Click words to analyze)</span>
                  <div className="text-xl md:text-2xl leading-[2.2] md:leading-[2.5] korean-text text-gray-800 whitespace-pre-wrap">
                    {selectedText.korean.split(/(\n\n)/).map((paragraph, pri) => (
                      paragraph.trim() ? (
                        <div key={pri} className="mb-8 flex flex-wrap gap-x-2 gap-y-2">
                          {paragraph.split(/(\s+)/).map((part, pi) => (
                            part.trim() ? (
                              <button 
                                key={pi} 
                                className={`hover:bg-indigo-50 hover:text-indigo-600 rounded px-1 transition-colors cursor-help decoration-indigo-200 decoration-wavy underline-offset-8 underline ${hoverWord?.word === part.replace(/[.?,!\n\r]/g, '') ? 'bg-indigo-100 text-indigo-700 font-bold' : ''}`}
                                onClick={() => handleWordClick(part)}
                              >
                                {part}
                              </button>
                            ) : <span key={pi}>{part}</span>
                          ))}
                        </div>
                      ) : null
                    ))}
                  </div>
                </div>
                {showEnglish && (
                  <div className="pt-10 border-t border-gray-100 animate-slide-up">
                    <span className="text-[10px] font-black uppercase text-rose-400 tracking-widest block mb-4">English Logic Guide</span>
                    <p className="text-lg md:text-xl leading-relaxed text-gray-500 italic whitespace-pre-wrap">{selectedText.english}</p>
                    <div className="mt-8 pt-6 border-t border-gray-50 flex flex-wrap gap-4">
                      <a 
                        href="https://papago.naver.com/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 text-indigo-600 font-bold text-xs hover:underline"
                      >
                        <span>🌐</span> Naver Papago
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[3rem] h-[500px] flex flex-col items-center justify-center text-gray-300">
              <span className="text-6xl mb-4">📖</span>
              <p className="font-bold text-center px-6">Select a text to practice logical immersion.<br/>Advanced texts feature multi-paragraph analysis.</p>
            </div>
          )}
        </div>
      </div>

      {hoverWord && (
        <div className="fixed bottom-10 right-10 w-80 bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border-2 border-indigo-500 p-6 z-[400] animate-pop-in">
          <div className="flex justify-between items-center mb-3">
            <h5 className="font-black text-indigo-600 text-xl">{hoverWord.word}</h5>
            <button onClick={() => setHoverWord(null)} className="text-gray-400 hover:text-gray-900">✕</button>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Logic Analysis</p>
            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{hoverWord.analysis}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReadingPage;
