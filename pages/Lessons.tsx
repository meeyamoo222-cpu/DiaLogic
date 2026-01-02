
import React, { useState, useRef, useEffect } from 'react';
import { PRESET_LESSONS } from '../constants';
import { Lesson, LessonStep } from '../types';
import { generateLesson, markDrawing } from '../services/gemini';

type Duration = '5m' | '10m' | '20m';

const LessonsPage: React.FC = () => {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [traceCount, setTraceCount] = useState(0);
  const [lessonDuration, setLessonDuration] = useState<Duration>('10m');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [robotPos, setRobotPos] = useState({ x: 50, y: 50 });
  const [shake, setShake] = useState(false);
  const [marking, setMarking] = useState(false);

  // Map duration to repetitions
  const repetitionMap: Record<Duration, number> = {
    '5m': 2,
    '10m': 5,
    '20m': 10
  };

  useEffect(() => {
    if (activeLesson?.steps[stepIndex].type === 'write') {
      const interval = setInterval(() => {
        setRobotPos(prev => {
          const targetX = 250;
          const targetY = 250;
          const nx = prev.x >= targetX ? 50 : prev.x + 5;
          const ny = prev.y >= targetY ? 50 : prev.y + 5;
          return { x: nx, y: ny };
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [stepIndex, activeLesson]);

  const startLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setStepIndex(0);
    setFeedback(null);
    setTraceCount(0);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const newLesson = await generateLesson('Intermediate');
      // Ensure AI-generated structure is handled
      startLesson(newLesson);
    } catch (e) { alert("Generation failed."); }
    setGenerating(false);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const validateWriting = async () => {
    const canvas = canvasRef.current;
    if (!canvas || marking) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const hasDrawing = imageData.data.some(channel => channel !== 0);

    if (!hasDrawing) {
      setFeedback("Draw the character first!");
      triggerShake();
      return;
    }

    setMarking(true);
    setFeedback("⚡ Fast marking in progress...");
    
    const base64Image = canvas.toDataURL('image/png');
    const target = activeLesson?.steps[stepIndex].target || "";
    
    const result = await markDrawing(base64Image, target);
    setMarking(false);

    if (result.status === 'PASS') {
      const targetRepetitions = repetitionMap[lessonDuration];
      const newCount = traceCount + 1;
      setTraceCount(newCount);
      setFeedback(`Excellent! Repetitions: ${newCount}/${targetRepetitions}.`);
      clearCanvas();
      
      if (newCount >= targetRepetitions) {
        setFeedback(`Mastered! Logic confirmed. Next step ready.`);
        setTimeout(nextStep, 1000);
      }
    } else {
      triggerShake();
      setFeedback(`❌ ${result.reason || "Try being a bit neater!"}`);
    }
  };

  const nextStep = () => {
    if (activeLesson && stepIndex < activeLesson.steps.length - 1) {
      setStepIndex(stepIndex + 1);
      setFeedback(null);
      setTraceCount(0);
      setTimeout(clearCanvas, 50);
    } else {
      setActiveLesson(null);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const onMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY) - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#6366f1';
  };

  const onMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY) - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onMouseUp = () => setIsDrawing(false);

  const currentStep = activeLesson?.steps[stepIndex];

  if (activeLesson && currentStep) {
    return (
      <div className={`animate-fade-in pb-20 max-w-3xl mx-auto text-center space-y-8 px-4 ${shake ? 'animate-shake' : ''}`}>
        <header className="space-y-2">
          <div className="flex items-center justify-center gap-4">
            <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{activeLesson.category || 'AI Powered'}</span>
            <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Step {stepIndex + 1} of {activeLesson.steps.length}</span>
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">{currentStep.title}</h2>
          <p className="text-indigo-600 font-bold text-lg">{currentStep.prompt}</p>
        </header>

        <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-2xl relative overflow-hidden">
          {currentStep.type === 'write' && (
            <div className="space-y-8">
              <div className="relative mx-auto w-[300px] h-[300px]">
                <p className="absolute inset-0 flex items-center justify-center text-[180px] font-black text-indigo-50 opacity-10 pointer-events-none korean-text select-none">{currentStep.target}</p>
                <div 
                  className="absolute z-10 w-6 h-6 bg-rose-500 rounded-full shadow-lg border-2 border-white transition-all pointer-events-none flex items-center justify-center"
                  style={{ left: robotPos.x - 12, top: robotPos.y - 12 }}
                >
                  <span className="text-[10px] text-white">🤖</span>
                </div>
                <canvas 
                  ref={canvasRef} 
                  width={300} 
                  height={300} 
                  onMouseDown={onMouseDown} 
                  onMouseMove={onMouseMove} 
                  onMouseUp={onMouseUp} 
                  onMouseLeave={onMouseUp}
                  onTouchStart={onMouseDown} 
                  onTouchMove={onMouseMove} 
                  onTouchEnd={onMouseUp} 
                  className="relative z-20 border-4 border-dashed border-indigo-100 rounded-3xl cursor-crosshair bg-white shadow-inner" 
                />
              </div>
              
              <div className="flex flex-col items-center gap-4">
                <div className="w-full max-w-xs bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 transition-all" style={{ width: `${(traceCount / repetitionMap[lessonDuration]) * 100}%` }} />
                </div>
                <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">Progress: {traceCount}/{repetitionMap[lessonDuration]} Passed</p>
                
                <div className="flex gap-4">
                   <button onClick={clearCanvas} className="px-6 py-3 bg-gray-100 rounded-2xl text-[10px] font-black uppercase text-gray-400 hover:bg-gray-200 transition-colors">Clear</button>
                   <button 
                    onClick={validateWriting} 
                    disabled={marking}
                    className="px-10 py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase shadow-lg hover:bg-indigo-700 disabled:opacity-50"
                   >
                    {marking ? '⚡ Checking...' : 'Submit Logic'}
                   </button>
                </div>
              </div>
            </div>
          )}

          {currentStep.type === 'read' && (
            <div className="space-y-10 py-12">
              <h3 className="text-9xl font-black text-indigo-600 korean-text drop-shadow-sm">{currentStep.target}</h3>
              <div className="p-8 bg-indigo-900 rounded-[2.5rem] text-white font-bold animate-pulse">Read this aloud!</div>
              <button onClick={nextStep} className="px-16 py-5 bg-indigo-600 text-white rounded-3xl font-black uppercase text-sm shadow-xl">I Read it! ➔</button>
            </div>
          )}

          {(currentStep.type === 'grammar' || currentStep.type === 'level') && (
            <div className="space-y-6">
               <div className="grid grid-cols-1 gap-4">
                {currentStep.options?.map((opt, i) => (
                  <button 
                    key={i} 
                    onClick={() => opt === currentStep.target ? nextStep() : setFeedback("❌ Try again!")} 
                    className="w-full p-8 rounded-[2rem] border-2 border-gray-50 font-black text-xl hover:border-indigo-600 hover:bg-indigo-50/30 text-gray-800 transition-all text-left flex justify-between items-center group"
                  >
                    <span>{opt}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">➔</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {feedback && (
            <div className={`mt-8 p-6 rounded-3xl text-sm font-black animate-slide-up border-2 ${feedback.includes("❌") ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
              {feedback}
            </div>
          )}
        </div>

        <button onClick={() => setActiveLesson(null)} className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-rose-500 transition-colors">Exit Lesson</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-12 pb-20 px-4">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Logical Immersions</h2>
          <p className="text-gray-500 mt-2 font-medium">Select your focus and depth level.</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Training Duration</label>
           <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
             {(['5m', '10m', '20m'] as Duration[]).map(d => (
               <button key={d} onClick={() => setLessonDuration(d)} className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${lessonDuration === d ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400'}`}>{d === '5m' ? 'Express' : d === '10m' ? 'Standard' : 'Intensive'}</button>
             ))}
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PRESET_LESSONS.map((l) => (
          <button 
            key={l.id} 
            onClick={() => startLesson(l)} 
            className="group bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-indigo-300 transition-all text-left relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl group-hover:scale-110 transition-transform">
              {l.category === 'Writing' ? '✍️' : l.category === 'Grammar' ? '🏗️' : '⚖️'}
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{lessonDuration}</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{l.category}</span>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{l.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-sm">{l.description}</p>
            <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Start {lessonDuration === '5m' ? 'Express' : lessonDuration === '10m' ? 'Training' : 'Drill'} <span>➔</span>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-indigo-900 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 text-9xl">✨</div>
        <div className="relative z-10 max-w-xl">
           <h3 className="text-3xl font-black mb-4">Unlimited AI Lessons</h3>
           <p className="text-indigo-200 text-lg mb-8 leading-relaxed">Let the DiaLogic Engine spin a custom learning path specifically for your current skill level.</p>
           <button onClick={handleGenerate} disabled={generating} className="bg-white text-indigo-900 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 shadow-xl transition-all disabled:opacity-50">
            {generating ? 'Logical AI Spinning...' : 'Generate Personalized Logic'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonsPage;
