
import React, { useState } from 'react';
import { getHelpResponse } from '../services/gemini';

const HelpPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const faqs = [
    { q: "How do I request a new deck?", a: "Go to the 'Changes, Requests & Custom Flashcards' section below to submit your ideas!" },
    { q: "What is Banmal?", a: "Informal speech level for close friends or people younger than you." },
    { q: "What is SOV?", a: "Subject-Object-Verb. Korean verbs always come at the very end of the logical sequence." },
  ];

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await getHelpResponse(query);
    setAnswer(res);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in pb-20 max-w-5xl mx-auto space-y-12 px-4 md:px-0">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">Help & Support</h2>
        <p className="text-gray-500 mt-2">Answers about the site and the Korean language.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-indigo-600 p-8 md:p-10 rounded-[3rem] text-white shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black mb-4">Changes, Requests & Custom Flashcards</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-8">
              Want a specific vocabulary set? Found a logical error? We want to hear your feedback to make DiaLogic better.
            </p>
          </div>
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSeDDGuTM1MFLe22egDdn4n4Zerlan01PqY8U4nBQ6aMdpHCwg/viewform?usp=dialog" 
            target="_blank" 
            className="w-full bg-white text-indigo-600 py-4 rounded-2xl font-black text-center text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-lg"
          >
            Submit Request 📋
          </a>
        </section>

        <section className="bg-white p-8 md:p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
          <h3 className="text-xl font-black text-gray-900">External Logical Aids</h3>
          <div className="grid grid-cols-1 gap-6">
            <ResourceBox title="Best for Speaking" links={[{ name: "Talk To Me In Korean", url: "https://talktomeinkorean.com/" }]} />
            <ResourceBox title="Best for Vocab" links={[{ name: "Naver Dictionary", url: "https://dict.naver.com/" }, { name: "Papago Translator", url: "https://papago.naver.com/" }]} />
            <ResourceBox title="Best for Reading" links={[{ name: "How To Study Korean", url: "https://www.howtostudykorean.com/" }]} />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <section className="space-y-4">
          <h3 className="text-xl font-black text-gray-900 mb-6">Common Logic FAQ</h3>
          {faqs.map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-50 shadow-sm">
              <p className="font-bold text-gray-800 text-sm mb-2">{f.q}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </section>

        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl">
          <h3 className="text-xl font-black text-gray-900 mb-4">Ask our AI Tutor</h3>
          <textarea value={query} onChange={(e) => setQuery(e.target.value)} className="w-full h-32 p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 ring-indigo-500 mb-4 text-sm" placeholder="Ask anything about Korean logic..." />
          <button onClick={handleAsk} disabled={loading || !query.trim()} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700">
            {loading ? 'Consulting Experts...' : 'Get Logic Answer'}
          </button>
          {answer && <div className="mt-6 p-4 bg-indigo-50 rounded-2xl text-xs text-gray-700 leading-relaxed animate-slide-up">{answer}</div>}
        </section>
      </div>
    </div>
  );
};

const ResourceBox: React.FC<{ title: string; links: { name: string; url: string }[] }> = ({ title, links }) => (
  <div>
    <h4 className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-2">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {links.map((link, idx) => (
        <a key={idx} href={link.url} target="_blank" className="text-[10px] font-bold text-gray-700 hover:text-indigo-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
          {link.name} 🔗
        </a>
      ))}
    </div>
  </div>
);

export default HelpPage;
