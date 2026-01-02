
// Add missing React import to fix 'Cannot find namespace React'
import React, { useState } from 'react';
import { getGrammarAnalysis } from '../services/gemini';

interface Task {
  target: string;
  translation: string;
  pieces: string[];
  level: string;
}

const TASKS: Task[] = [
  { target: "나 오늘 사과 먹어", translation: "I eat an apple today", pieces: ["나", "오늘", "사과", "먹어", "사과를"], level: "Banmal" },
  { target: "저는 물을 마셔요", translation: "I drink water", pieces: ["저는", "물을", "마셔요", "마셔", "나"], level: "Polite" },
  { target: "선생님께서 학교에 가세요", translation: "The teacher goes to school", pieces: ["선생님께서", "학교에", "가세요", "가요", "선생님은"], level: "Honorific" },
  { target: "친구야 밥 먹었니?", translation: "Friend, did you eat?", pieces: ["친구야", "밥", "먹었니?", "먹었어?", "식사"], level: "Banmal" },
  { target: "어머니 식사 하세요", translation: "Mother, please eat", pieces: ["어머니", "식사", "하세요", "밥", "먹어"], level: "Honorific" },
  { target: "이 책 정말 재미있어요", translation: "This book is really interesting", pieces: ["이", "책", "정말", "재미있어요", "재미있어"], level: "Polite" },
];

const GrammarPage: React.FC = () => {
  const [mode, setMode] = useState<'builder' | 'analysis'>('builder');
  const [currentTaskIdx, setCurrentTaskIdx] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{status: 'correct' | 'wrong' | null, score: number}>({status: null, score: 0});
  
  // Analysis states
  const [analysisInput, setAnalysisInput] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const task = TASKS[currentTaskIdx];

  const handleToggle = (piece: string) => {
    setFeedback({status: null, score: 0});
    if (selected.includes(piece)) {
      setSelected(selected.filter(p => p !== piece));
    } else {
      setSelected([...selected, piece]);
    }
  };

  const checkResult = () => {
    const joined = selected.join(' ');
    if (joined === task.target) {
      setFeedback({status: 'correct', score: 100});
      return;
    }
    const targetPieces = task.target.split(' ');
    let correctCount = 0;
    selected.forEach((p, i) => { if (p === targetPieces[i]) correctCount++; });
    const score = Math.round((correctCount / targetPieces.length) * 100);
    setFeedback({status: 'wrong', score});
  };

  const nextTask = () => {
    setCurrentTaskIdx((prev) => (prev + 1) % TASKS.length);
    setSelected([]);
    setFeedback({status: null, score: 0});
  };

  const handleAnalysisSubmit = async () => {
    if (!analysisInput.trim()) return;
    setLoading(true);
    try {
      const res = await getGrammarAnalysis(analysisInput);
      setAnalysisResult(res);
    } catch { alert("Failed to analyze."); }
    setLoading(false);
  };

  return (
    <div className="space-y-12 pb-20 animate-fade-in px-4">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Grammar Lab</h2>
          <p className="text-gray-500 mt-2">Master Korean structures through building or analysis.</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          <button onClick={() => setMode('builder')} className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${mode === 'builder' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400'}`}>Puzzle Builder</button>
          <button onClick={() => setMode('analysis')} className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${mode === 'analysis' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400'}`}>Logic Checker</button>
        </div>
      </header>

      {mode === 'builder' ? (
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{task.level} Level</span>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Task {currentTaskIdx + 1} / {TASKS.length}</span>
          </div>

          <div className="text-center mb-10">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Translate This</p>
            <h3 className="text-2xl font-bold text-gray-800">"{task.translation}"</h3>
          </div>

          <div className="min-h-[100px] border-b-2 border-gray-50 mb-10 flex flex-wrap gap-2 justify-center p-4 bg-gray-50/50 rounded-2xl">
            {selected.map((p, i) => (
              <button key={i} onClick={() => handleToggle(p)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold animate-pop-in shadow-md">
                {p}
              </button>
            ))}
            {selected.length === 0 && <span className="text-gray-300 italic self-center">Tap words below...</span>}
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {task.pieces.map((p, i) => (
              <button
                key={i}
                disabled={selected.includes(p)}
                onClick={() => handleToggle(p)}
                className={`px-5 py-2.5 rounded-xl font-bold border-2 transition-all ${
                  selected.includes(p) ? 'bg-gray-100 border-gray-100 text-gray-200' : 'bg-white border-gray-100 text-gray-700 hover:border-indigo-400'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {feedback.status === 'correct' && <div className="bg-green-100 text-green-800 p-4 rounded-2xl font-bold text-center animate-slide-up">Perfect Logic! 🎉</div>}
            {feedback.status === 'wrong' && <div className="bg-rose-100 text-rose-800 p-4 rounded-2xl font-bold text-center">Structure error ({feedback.score}%)</div>}
            <div className="flex gap-4">
              <button onClick={() => setSelected([])} className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl font-black text-xs uppercase">Clear</button>
              {feedback.status === 'correct' ? (
                <button onClick={nextTask} className="flex-2 py-4 bg-green-600 text-white rounded-2xl font-black text-xs uppercase px-10 shadow-lg">Next Puzzle</button>
              ) : (
                <button onClick={checkResult} className="flex-2 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase px-10 shadow-lg">Check Logic</button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-gray-100 shadow-xl space-y-6">
            <h3 className="text-2xl font-black text-gray-900">Custom Grammar Check</h3>
            <p className="text-sm text-gray-500">Type any Korean sentence to get an expert logical breakdown of its grammar, spelling, and natural flow.</p>
            <textarea
              value={analysisInput}
              onChange={(e) => setAnalysisInput(e.target.value)}
              placeholder="Enter your Korean sentence here..."
              className="w-full h-40 p-6 bg-gray-50 rounded-3xl border-none focus:ring-2 ring-indigo-500 text-lg korean-text"
            />
            <button
              onClick={handleAnalysisSubmit}
              disabled={loading || !analysisInput.trim()}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all disabled:bg-gray-200"
            >
              {loading ? 'Consulting Logic Engine...' : '✨ Get Grammar Feedback'}
            </button>
          </div>

          {analysisResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Corrected Version</h4>
                <p className="text-2xl font-bold text-gray-900 korean-text mb-6">{analysisResult.corrected}</p>
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <p className="text-[9px] font-black text-indigo-600 uppercase mb-1">Logic Tip</p>
                  <p className="text-xs text-indigo-900 leading-relaxed">{analysisResult.tips}</p>
                </div>
              </div>
              <div className="bg-green-50 p-8 rounded-[2.5rem] border border-green-100">
                <h4 className="text-[10px] font-black text-green-600 uppercase tracking-[0.2em] mb-4">Expert Feedback</h4>
                <p className="text-sm text-green-900 leading-relaxed font-medium">{analysisResult.feedback}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GrammarPage;
