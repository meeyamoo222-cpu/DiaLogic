
import React, { useState, useRef, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Home from './pages/Home';
import HangulPage from './pages/Hangul';
import GrammarPage from './pages/Grammar';
import ChatbotPage from './pages/Chatbot';
import FlashcardsPage from './pages/Flashcards';
import ReadingPage from './pages/Reading';
import LanguageLevelsPage from './pages/LanguageLevels';
import WritingPage from './pages/Writing';
import HelpPage from './pages/Help';
import ProfilePage from './pages/Profile';
import CultureCornerPage from './pages/CultureCorner';
import LessonsPage from './pages/Lessons';
import { getHelpResponse } from './services/gemini';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isSidebarShrunk, setIsSidebarShrunk] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showTabletAdvice, setShowTabletAdvice] = useState(false);
  
  const [position, setPosition] = useState({ x: window.innerWidth - 340, y: window.innerHeight - 300 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ offsetX: number, offsetY: number } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const isTablet = window.innerWidth >= 768 && window.innerWidth <= 1024;
      const isPortrait = window.innerHeight > window.innerWidth;
      setShowTabletAdvice(isTablet && isPortrait);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    const res = await getHelpResponse(aiInput);
    setAiResponse(res);
    setIsAiLoading(false);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = {
      offsetX: e.clientX - position.x,
      offsetY: e.clientY - position.y
    };
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging || !dragRef.current) return;
    const width = isCollapsed ? 120 : 320;
    
    const newX = Math.max(0, Math.min(window.innerWidth - width, e.clientX - dragRef.current.offsetX));
    const newY = Math.max(0, Math.min(window.innerHeight - (isCollapsed ? 60 : 200), e.clientY - dragRef.current.offsetY));
    setPosition({ x: newX, y: newY });
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent) => onMouseMove(e);
    const handleUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home setTab={setActiveTab} />;
      case 'hangul': return <HangulPage />;
      case 'grammar': return <GrammarPage />;
      case 'levels': return <LanguageLevelsPage />;
      case 'chat': return <ChatbotPage />;
      case 'flashcards': return <FlashcardsPage />;
      case 'reading': return <ReadingPage />;
      case 'writing': return <WritingPage onNavigate={setActiveTab} />;
      case 'help': return <HelpPage />;
      case 'profile': return <ProfilePage onNavigate={setActiveTab} />;
      case 'culture': return <CultureCornerPage />;
      case 'lessons': return <LessonsPage />;
      default: return <Home setTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f9fafb] transition-all duration-300 overflow-x-hidden">
      <Analytics />
      <SpeedInsights />
      {showTabletAdvice && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[600] bg-indigo-600 text-white px-6 py-2 rounded-full text-xs font-bold shadow-2xl animate-bounce">
          🔄 Turn your tablet horizontally!
        </div>
      )}

      <nav className={`${isSidebarShrunk ? 'md:w-20' : 'md:w-64'} w-full bg-white border-b md:border-r border-gray-100 p-4 md:sticky md:top-0 md:h-screen flex flex-col shrink-0 z-50 transition-all duration-300`}>
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-2 cursor-pointer overflow-hidden" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100 shrink-0">D</div>
            {!isSidebarShrunk && (
              <div className="animate-fade-in whitespace-nowrap">
                <h1 className="text-2xl font-black text-gray-900 tracking-tighter">DiaLogic</h1>
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsSidebarShrunk(!isSidebarShrunk)}
            className="hidden md:flex w-8 h-8 items-center justify-center hover:bg-gray-50 rounded-lg text-gray-400"
          >
            {isSidebarShrunk ? '➔' : '⇠'}
          </button>
        </div>
        
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto md:overflow-x-hidden gap-1 no-scrollbar pb-4 md:pb-6 flex-1">
          <NavButton active={activeTab === 'home'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('home')} icon="🏠" label="Home" />
          <div className="h-px bg-gray-50 my-2 hidden md:block" />
          <NavButton active={activeTab === 'profile'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('profile')} icon="👤" label="Profile" />
          <NavButton active={activeTab === 'culture'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('culture')} icon="🎎" label="Culture" />
          <NavButton active={activeTab === 'lessons'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('lessons')} icon="🎓" label="Lessons" />
          <div className="h-px bg-gray-50 my-2 hidden md:block" />
          <NavButton active={activeTab === 'hangul'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('hangul')} icon="🔤" label="Hangeul" />
          <NavButton active={activeTab === 'grammar'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('grammar')} icon="🏗️" label="Grammar" />
          <NavButton active={activeTab === 'levels'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('levels')} icon="⚖️" label="Language" />
          <NavButton active={activeTab === 'chat'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('chat')} icon="💬" label="Chat AI" />
          <NavButton active={activeTab === 'flashcards'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('flashcards')} icon="🗂️" label="Vocab" />
          <NavButton active={activeTab === 'reading'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('reading')} icon="📚" label="Reading" />
          <NavButton active={activeTab === 'writing'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('writing')} icon="✍️" label="Writing" />
          <div className="h-px bg-gray-50 my-2 hidden md:block" />
          <NavButton active={activeTab === 'help'} shrunk={isSidebarShrunk} onClick={() => setActiveTab('help')} icon="❓" label="Help" />
        </div>
      </nav>

      <main className="flex-1 p-4 md:p-12 overflow-y-auto relative pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>

        {activeTab !== 'home' && (
          <div 
            style={{ 
              left: position.x, 
              top: position.y, 
              width: isCollapsed ? '120px' : '320px',
              transition: isDragging ? 'none' : 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}
            className={`fixed z-[300] shadow-2xl rounded-3xl overflow-hidden border border-gray-100 bg-white ${isDragging ? 'scale-[1.02] shadow-indigo-100/50 cursor-grabbing' : 'transition-transform'}`}
          >
            <div 
              onMouseDown={onMouseDown}
              className="bg-white p-4 flex items-center justify-between border-b border-gray-50 cursor-grab active:cursor-grabbing select-none"
            >
              <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                <span className="text-xl shrink-0">✨</span>
                {!isCollapsed && <span className="text-xs font-black text-gray-900 uppercase tracking-widest">Logic Bot</span>}
              </div>
              <button onClick={(e) => { e.stopPropagation(); setIsCollapsed(!isCollapsed); }} className="p-1 hover:bg-indigo-50 rounded-lg text-[9px] font-black text-indigo-400 uppercase tracking-widest transition-colors">
                {isCollapsed ? 'Open' : 'Shrink'}
              </button>
            </div>
            {!isCollapsed && (
              <div className="bg-white p-5 animate-slide-up space-y-4">
                <form onSubmit={handleAiAsk} className="relative">
                  <input type="text" value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask a quick question..." className="w-full p-3 bg-gray-50 rounded-xl text-xs outline-none focus:ring-2 ring-indigo-500 border-none pr-10" />
                  <button type="submit" className="absolute right-2 top-1.5 p-1.5 text-indigo-600 hover:scale-110 transition-transform">
                    {isAiLoading ? '⏳' : '➔'}
                  </button>
                </form>
                
                <div className="flex gap-2">
                  <a href="https://papago.naver.com/" target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-50 text-green-700 p-2 rounded-xl text-[9px] font-black uppercase text-center hover:bg-green-100 transition-colors">Papago 🌐</a>
                  <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" className="flex-1 bg-indigo-50 text-indigo-700 p-2 rounded-xl text-[9px] font-black uppercase text-center hover:bg-indigo-100 transition-colors">Google AI ✨</a>
                </div>

                {aiResponse && (
                  <div className="mt-3 p-3 bg-indigo-50 rounded-xl max-h-48 overflow-y-auto no-scrollbar animate-slide-up">
                    <p className="text-[10px] text-gray-700 leading-relaxed font-medium">{aiResponse}</p>
                    <button onClick={() => setAiResponse('')} className="mt-2 text-[9px] font-black uppercase text-indigo-400 hover:underline">Clear</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; shrunk: boolean; onClick: () => void; icon: string; label: string }> = ({ active, shrunk, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all whitespace-nowrap group ${
      active 
        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' 
        : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
    } ${shrunk ? 'justify-center w-12 h-12 p-0' : 'w-full'}`}
    title={shrunk ? label : ''}
  >
    <span className="text-base shrink-0">{icon}</span>
    {!shrunk && <span className="animate-fade-in">{label}</span>}
  </button>
);

export default App;
