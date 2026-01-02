
import React, { useState, useEffect } from 'react';
import { DECKS as STATIC_DECKS } from '../constants';
import { Deck, Flashcard } from '../types';

const FlashcardsPage: React.FC = () => {
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [activeCards, setActiveCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hideRomanization, setHideRomanization] = useState(false);

  useEffect(() => {
    if (selectedDeck) {
      setActiveCards(selectedDeck.cards || []);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [selectedDeck]);

  const handleNext = () => {
    if (currentIndex < activeCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  if (!selectedDeck) {
    return (
      <div className="animate-fade-in pb-20 px-4">
        <header className="mb-12">
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Vocab Hub</h2>
          <p className="text-gray-500 mt-2 font-medium">Build your logical Korean lexicon.</p>
        </header>

        <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 mb-12 flex gap-8 items-center shadow-sm">
          <span className="text-5xl drop-shadow-sm">💡</span>
          <div className="space-y-2">
            <h4 className="font-black text-amber-900 uppercase text-xs tracking-widest">Logic Reminder: The Konglish Trap</h4>
            <p className="text-sm text-amber-800 leading-relaxed max-w-2xl">
              Be careful with words transliterated from English! They often have specific logical shifts. For instance, <span className="font-bold underline italic">"베란다" (veranda)</span> in Korea is logically used for what we call a <span className="font-bold">balcony</span>. Always check the social logic of a word, even if it sounds familiar!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {STATIC_DECKS.map((d) => (
            <button 
              key={d.id} 
              onClick={() => setSelectedDeck(d)} 
              className="p-10 rounded-[3rem] border-2 bg-white border-gray-50 shadow-sm hover:border-indigo-500 hover:shadow-xl hover:scale-105 transition-all text-center group relative overflow-hidden"
            >
              <div className="text-5xl mb-6 group-hover:rotate-12 transition-transform">📚</div>
              <h3 className="font-black text-gray-900 text-base mb-1 tracking-tight">{d.title}</h3>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{d.cards?.length || 0} Cards</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const currentCard = activeCards.length > 0 ? activeCards[currentIndex] : null;

  return (
    <div className="animate-fade-in pb-20 max-w-2xl mx-auto px-4">
      <div className="flex items-center justify-between mb-10">
        <button onClick={() => setSelectedDeck(null)} className="text-indigo-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:translate-x-[-4px] transition-transform"><span>←</span> Vocab Hub</button>
        <button onClick={() => setHideRomanization(!hideRomanization)} className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase transition-all shadow-sm ${hideRomanization ? 'bg-indigo-600 text-white shadow-indigo-100' : 'bg-white text-gray-500 border border-gray-100'}`}>
          {hideRomanization ? 'Show Romanization' : 'Hide Romanization'}
        </button>
      </div>

      <div className="text-center mb-8">
        <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Card {currentIndex + 1} / {activeCards.length}</span>
        <h3 className="font-black text-gray-900 text-2xl mt-4 tracking-tight">{selectedDeck.title}</h3>
      </div>

      <div className="perspective-2000">
        <div onClick={() => setIsFlipped(!isFlipped)} className={`relative w-full h-[450px] transition-all duration-700 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}>
          {/* Front */}
          <div className="absolute inset-0 bg-white border-2 border-indigo-50 rounded-[4rem] shadow-2xl flex flex-col items-center justify-center backface-hidden p-12">
            <span className="text-[120px] font-black korean-text text-indigo-600 mb-8 drop-shadow-sm">{currentCard?.korean}</span>
            {!hideRomanization && <span className="text-gray-400 font-black text-2xl uppercase tracking-[0.2em]">{currentCard?.pronunciation}</span>}
            <div className="mt-12 text-[10px] font-black text-gray-300 uppercase tracking-widest animate-pulse">Tap to Flip Logic</div>
          </div>
          {/* Back */}
          <div className="absolute inset-0 bg-indigo-600 border-4 border-indigo-700 rounded-[4rem] shadow-2xl flex flex-col items-center justify-center backface-hidden rotate-y-180 p-12 text-white text-center">
            <span className="text-5xl font-black mb-6 tracking-tight">{currentCard?.english}</span>
            <div className="w-24 h-1.5 bg-indigo-400/30 rounded-full mb-10" />
            <p className="korean-text text-2xl font-bold opacity-90 mb-4">{currentCard?.korean}</p>
            <p className="text-xs uppercase font-black text-indigo-200 tracking-[0.3em]">Translation Confirmed</p>
          </div>
        </div>
      </div>

      <div className="flex gap-6 mt-16">
        <button onClick={handlePrev} disabled={currentIndex === 0} className="flex-1 py-6 bg-white border-2 border-gray-100 text-gray-400 rounded-[2.5rem] font-black text-xs hover:bg-gray-50 disabled:opacity-30 transition-all uppercase tracking-widest shadow-sm">Previous</button>
        <button onClick={handleNext} disabled={currentIndex === activeCards.length - 1} className="flex-1 py-6 bg-indigo-600 text-white rounded-[2.5rem] font-black text-xs hover:bg-indigo-700 hover:scale-[1.02] disabled:opacity-30 shadow-2xl shadow-indigo-200 transition-all uppercase tracking-widest">Next Logic</button>
      </div>

      <style>{`
        .perspective-2000 { perspective: 2000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default FlashcardsPage;
