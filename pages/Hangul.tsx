
import React, { useState } from 'react';
import { HANGUL_DATA, NUMBER_DATA } from '../constants';
import { HangulChar } from '../types';

const HangulPage: React.FC = () => {
  const [selected, setSelected] = useState<HangulChar | null>(null);

  return (
    <div className="pb-20 space-y-16 animate-fade-in px-4">
      <header className="mb-8">
        <h2 className="text-4xl font-black text-gray-900 tracking-tight">Hangeul Alphabet</h2>
        <p className="text-gray-500 mt-2 text-lg">Master the logic of the Korean writing system.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <AlphabetSection title="Basic Consonants" data={HANGUL_DATA.filter(i => i.type === 'consonant')} selected={selected} onSelect={setSelected} />
          <AlphabetSection title="Double Consonants" data={HANGUL_DATA.filter(i => i.type === 'double-consonant')} selected={selected} onSelect={setSelected} />
          <AlphabetSection title="Vowels" data={HANGUL_DATA.filter(i => i.type === 'vowel')} selected={selected} onSelect={setSelected} />
          <AlphabetSection title="Combined Vowels" data={HANGUL_DATA.filter(i => i.type === 'combined-vowel')} selected={selected} onSelect={setSelected} />
        </div>

        <div className="lg:col-span-4">
          {selected ? (
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 sticky top-8 animate-pop-in">
              <div className="text-center mb-8">
                <div className="text-9xl font-black text-indigo-600 korean-text mb-4 drop-shadow-sm">{selected.char}</div>
                <h3 className="text-2xl font-black text-gray-900">{selected.name}</h3>
                <p className="text-indigo-400 font-black text-xl uppercase tracking-tighter mt-1">{selected.romanization}</p>
              </div>
              <div className="space-y-8">
                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 relative overflow-hidden text-sm">
                  <p className="font-black text-amber-600 uppercase mb-2 tracking-widest text-[10px]">👅 Logic Tip</p>
                  <p className="text-amber-900">Korean sounds are built on mouth shapes. For <span className="font-bold">"{selected.char}"</span>, the tongue position matters!</p>
                </div>
                <InfoBox label="Stroke Order" value={
                  <ol className="list-decimal list-inside text-sm space-y-2 mt-2 text-gray-600 font-medium">
                    {selected.strokes.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                } />
                <div className="grid grid-cols-2 gap-4">
                  <InfoItem label="Sound" value={selected.sound} />
                  <InfoItem label="In English" value={selected.englishApprox} />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-[2.5rem] p-12 text-center text-gray-400 h-96 flex flex-col items-center justify-center shadow-sm">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4">✍️</div>
              <p className="font-bold max-w-[200px]">Select a character to view stroke logic.</p>
            </div>
          )}
        </div>
      </div>

      <section className="bg-white rounded-[3rem] p-12 border border-gray-100 shadow-xl space-y-12">
        <h3 className="text-3xl font-black text-gray-900">The Logic of Numbers</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="overflow-hidden rounded-3xl border border-gray-100">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-indigo-600 text-white">
                  <th className="p-5 font-black uppercase text-[10px]">Num</th>
                  <th className="p-5 font-black uppercase text-[10px]">Sino-Korean</th>
                  <th className="p-5 font-black uppercase text-[10px]">Native Korean</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {NUMBER_DATA.map((n, i) => (
                  <tr key={i} className="hover:bg-indigo-50/30 transition-colors">
                    <td className="p-5 font-black text-indigo-600">{n.val}</td>
                    <td className="p-5 font-bold korean-text">{n.sino}</td>
                    <td className="p-5 font-bold text-gray-800 korean-text">{n.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-10">
            <div>
              <h4 className="text-xl font-black mb-4 flex items-center gap-2">⚖️ Usage Logic</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 p-6 rounded-2xl">
                  <p className="text-[10px] font-black uppercase text-indigo-600 mb-2">Sino-Korean</p>
                  <ul className="text-xs space-y-2 text-indigo-900 font-medium">
                    <li>• Dates (Year, Month, Day)</li>
                    <li>• Money (Won)</li>
                    <li>• Minutes & Seconds</li>
                    <li>• Phone Numbers</li>
                  </ul>
                </div>
                <div className="bg-rose-50 p-6 rounded-2xl">
                  <p className="text-[10px] font-black uppercase text-rose-600 mb-2">Native Korean</p>
                  <ul className="text-xs space-y-2 text-rose-900 font-medium">
                    <li>• Hours (of the clock)</li>
                    <li>• Counting objects/people</li>
                    <li>• Age</li>
                    <li>• Small sets (1-99)</li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-black mb-4 flex items-center gap-2">📦 Counters & Ordinals</h4>
              <div className="space-y-4">
                <CounterItem marker="개 (gae)" desc="General objects" example="사과 한 개 (1 apple)" />
                <CounterItem marker="명 (myeong)" desc="People" example="친구 두 명 (2 friends)" />
                <CounterItem marker="잔 (jan)" desc="Glasses/Cups" example="커피 세 잔 (3 coffees)" />
                <div className="bg-amber-50 p-6 rounded-2xl">
                  <p className="text-[10px] font-black uppercase text-amber-600 mb-2">Ordinals (Order)</p>
                  <p className="text-xs text-amber-900">First: <b>첫째</b> (irregular), Second: <b>둘째</b>, Third: <b>셋째</b>. Uses Native system + '째'.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CounterItem: React.FC<{marker: string, desc: string, example: string}> = ({marker, desc, example}) => (
  <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center">
    <div><p className="font-bold text-gray-800">{marker}</p><p className="text-[10px] text-gray-400">{desc}</p></div>
    <p className="text-xs font-medium text-indigo-600 italic">{example}</p>
  </div>
);

const AlphabetSection: React.FC<{title: string, data: HangulChar[], selected: HangulChar | null, onSelect: (c: HangulChar) => void}> = ({title, data, selected, onSelect}) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">{title}</h3>
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
      {data.map((item) => (
        <button key={item.char} onClick={() => onSelect(item)} className={`aspect-square flex flex-col items-center justify-center rounded-2xl border-2 transition-all ${selected?.char === item.char ? 'border-indigo-500 bg-indigo-50 scale-110 shadow-lg' : 'border-transparent bg-gray-50 hover:bg-gray-100'}`}>
          <span className="text-3xl font-black korean-text">{item.char}</span>
          <span className="text-[10px] text-indigo-400 font-black mt-1 uppercase">{item.romanization}</span>
        </button>
      ))}
    </div>
  </div>
);

const InfoItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div><p className="text-[10px] text-gray-400 font-black uppercase mb-1">{label}</p><p className="text-gray-900 font-bold text-lg">{value}</p></div>
);

const InfoBox: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div><p className="text-[10px] text-gray-400 font-black uppercase mb-1">{label}</p>{value}</div>
);

export default HangulPage;
