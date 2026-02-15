
import React, { useState } from 'react';
import { PERSONAS, SAMPLE_TEXTS } from './constants';
import { Persona, Tone, TransformationResult } from './types';
import { adaptText } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedPersona, setSelectedPersona] = useState<Persona>(PERSONAS[0]);
  const [selectedTone, setSelectedTone] = useState<Tone>(PERSONAS[0].defaultTone);
  const [isLoading, setIsLoading] = useState(false);
  const [showSamples, setShowSamples] = useState(false);
  const [history, setHistory] = useState<TransformationResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handlePersonaChange = (persona: Persona) => {
    setSelectedPersona(persona);
    setSelectedTone(persona.defaultTone);
  };

  const handleTransform = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const adapted = await adaptText(inputText, selectedPersona, selectedTone);
      const result: TransformationResult = {
        original: inputText,
        adapted,
        persona: selectedPersona,
        tone: selectedTone,
        timestamp: Date.now(),
      };
      setHistory((prev) => [result, ...prev]);
    } catch (err) {
      setError("Teksti kohandamine ebaõnnestus. Palun proovi uuesti.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectSample = (text: string) => {
    setInputText(text);
    setShowSamples(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-slate-800 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold flex items-center justify-center md:justify-start gap-4 tracking-tight text-white">
              <i className="fa-solid fa-wand-magic-sparkles text-indigo-400"></i>
              Persoona-Põhine Kirjutaja
            </h1>
            <p className="mt-3 text-slate-400 text-lg max-w-2xl">
              Muuda oma sõnumid personaalseks. Vali sihtrühm ja lase tehisintellektil sisu vastavalt kohandada.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
              <i className="fa-solid fa-brain text-indigo-400 text-xl"></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Tehnoloogia</p>
              <p className="text-sm font-semibold text-slate-200">Gemini 3 Flash AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar / Configuration */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Input Box */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden">
            <div className="px-6 py-4 bg-slate-800/30 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-align-left text-indigo-400"></i>
                <h3 className="font-bold text-slate-300 uppercase tracking-wider text-xs">1. Sinu algtekst</h3>
              </div>
              <button 
                onClick={() => setShowSamples(!showSamples)}
                className="text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1.5 rounded-lg hover:bg-indigo-500/20 transition-all flex items-center gap-1.5"
              >
                <i className="fa-solid fa-list-ul"></i>
                KASUTA NÄIDIST
              </button>
            </div>
            <div className="p-6 relative">
              {showSamples && (
                <div className="absolute inset-x-0 top-0 z-20 p-6 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 shadow-2xl max-h-[350px] overflow-y-auto animate-in fade-in zoom-in duration-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Vali näidistekst (25 valikut)</span>
                    <button onClick={() => setShowSamples(false)} className="text-slate-500 hover:text-white transition-colors p-1">
                      <i className="fa-solid fa-xmark text-lg"></i>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_TEXTS.map((sample, i) => (
                      <button
                        key={i}
                        onClick={() => selectSample(sample.text)}
                        className="bg-slate-800 hover:bg-indigo-500/20 border border-slate-700 hover:border-indigo-500/30 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-indigo-200 transition-all"
                      >
                        {sample.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <textarea
                className="w-full h-44 p-4 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-slate-100 placeholder:text-slate-600"
                placeholder="Kirjuta siia sõnum või reklaamtekst, mida soovid muuta..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>
          </div>

          {/* Persona Selection */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden">
            <div className="px-6 py-4 bg-slate-800/30 border-b border-slate-800 flex items-center gap-3">
              <i className="fa-solid fa-users text-indigo-400"></i>
              <h3 className="font-bold text-slate-300 uppercase tracking-wider text-xs">2. Vali sihtrühm</h3>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-2">
                {PERSONAS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handlePersonaChange(p)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all text-center group ${
                      selectedPersona.id === p.id
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
                    }`}
                  >
                    <i className={`fa-solid ${p.icon} text-xl ${selectedPersona.id === p.id ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`}></i>
                    <span className="font-bold text-xs truncate w-full">{p.name}</span>
                  </button>
                ))}
              </div>

              {/* Persona Details Box */}
              <div className="mt-4 p-5 bg-slate-950/50 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                  <span className="text-indigo-300 font-bold text-sm tracking-wide">{selectedPersona.role}</span>
                </div>
                <div className="grid grid-cols-1 gap-2 text-[11px] leading-relaxed">
                  <p><span className="font-black text-slate-500 uppercase mr-2 tracking-tighter">Huvid:</span> <span className="text-slate-300">{selectedPersona.interests}</span></p>
                  <p><span className="font-black text-slate-500 uppercase mr-2 tracking-tighter">Vajadused:</span> <span className="text-slate-300">{selectedPersona.needs}</span></p>
                  <p><span className="font-black text-slate-500 uppercase mr-2 tracking-tighter">Stiil:</span> <span className="text-slate-300">{selectedPersona.communicationStyle}</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Tone & Action */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 flex flex-col gap-5">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Suhtlustoon</label>
              <div className="relative">
                <select
                  value={selectedTone}
                  onChange={(e) => setSelectedTone(e.target.value as Tone)}
                  className="w-full p-4 bg-slate-950/50 border border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-slate-200 appearance-none"
                >
                  {Object.values(Tone).map((t) => (
                    <option key={t} value={t} className="bg-slate-900">
                      {t}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                  <i className="fa-solid fa-chevron-down text-xs"></i>
                </div>
              </div>
            </div>

            <button
              onClick={handleTransform}
              disabled={isLoading || !inputText.trim()}
              className={`w-full py-5 rounded-2xl font-black text-white shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-3 text-lg overflow-hidden relative group ${
                isLoading || !inputText.trim()
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                  : 'bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/40'
              }`}
            >
              {!isLoading && (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              )}
              {isLoading ? (
                <>
                  <i className="fa-solid fa-spinner animate-spin"></i>
                  <span>KOHANDAN...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-sparkles"></i>
                  <span>KOHANDA SISU</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="bg-red-500/10 text-red-400 p-5 rounded-2xl border border-red-500/20 text-sm flex gap-4 animate-in fade-in slide-in-from-bottom-2">
              <i className="fa-solid fa-circle-exclamation text-lg"></i>
              <p className="font-medium">{error}</p>
            </div>
          )}
        </aside>

        {/* Content / Results */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-white flex items-center gap-3">
              <i className="fa-solid fa-wand-sparkles text-indigo-500"></i>
              Tulemused
            </h2>
            {history.length > 0 && (
              <span className="bg-slate-800 text-slate-400 border border-slate-700 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider">
                {history.length} KOHANDUST
              </span>
            )}
          </div>

          {history.length === 0 ? (
            <div className="bg-slate-900 border-2 border-dashed border-slate-800 rounded-[2.5rem] h-[600px] flex flex-col items-center justify-center text-slate-500 p-12 text-center group">
              <div className="w-28 h-28 bg-slate-800 rounded-[2rem] flex items-center justify-center mb-8 border border-slate-700 group-hover:border-indigo-500/30 transition-all duration-500 shadow-inner">
                <i className="fa-solid fa-feather-pointed text-5xl opacity-20 group-hover:opacity-100 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-500"></i>
              </div>
              <h3 className="text-2xl font-black text-slate-300 mb-3 tracking-tight">Valmis looma!</h3>
              <p className="max-w-xs mx-auto text-slate-500 font-medium">Vali vasakult sobiv persona ja sisesta tekst või proovi mõnda näidist.</p>
            </div>
          ) : (
            <div className="space-y-8 pb-12">
              {history.map((item, index) => (
                <div 
                  key={item.timestamp} 
                  className={`bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-800 overflow-hidden transition-all duration-500 ${
                    index === 0 ? 'ring-2 ring-indigo-500/40 border-indigo-500/30 scale-100 opacity-100' : 'opacity-40 scale-[0.98] hover:opacity-100 origin-top'
                  }`}
                >
                  <div className="bg-slate-800/50 px-8 py-6 border-b border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${index === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
                        <i className={`fa-solid ${item.persona.icon} text-xl`}></i>
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-white tracking-tight">{item.persona.name}</span>
                          <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-black px-2.5 py-1 rounded-lg uppercase tracking-widest">
                            {item.tone}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">
                          {new Date(item.timestamp).toLocaleTimeString()} &bull; {item.persona.role}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(item.adapted)}
                      className="group bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-5 py-2.5 rounded-xl border border-slate-700 transition-all flex items-center gap-2.5 text-sm font-bold"
                    >
                      <i className="fa-regular fa-copy group-active:scale-90 transition-transform"></i>
                      KOPEERI
                    </button>
                  </div>
                  <div className="p-8">
                    <div className="prose prose-invert max-w-none">
                      <p className="text-slate-200 text-xl leading-relaxed whitespace-pre-wrap font-medium selection:bg-indigo-500/30">
                        {item.adapted}
                      </p>
                    </div>
                    
                    <div className="mt-10 pt-8 border-t border-slate-800 group/source">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] uppercase font-black text-slate-600 tracking-[0.3em]">Algne versioon</span>
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                          <i className="fa-solid fa-quote-right text-slate-700 group-hover/source:text-indigo-900 transition-colors"></i>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm italic font-medium leading-relaxed bg-slate-950/30 p-4 rounded-xl border border-slate-800/50">
                        "{item.original}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center border border-indigo-500/20">
              <i className="fa-solid fa-feather-pointed text-indigo-400"></i>
            </div>
            <span className="font-black text-slate-300 tracking-tight uppercase">Persoona-Põhine Kirjutaja</span>
          </div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-indigo-400 transition-colors font-bold uppercase tracking-widest text-[10px]">Juhend</a>
            <a href="#" className="hover:text-indigo-400 transition-colors font-bold uppercase tracking-widest text-[10px]">Privaatsus</a>
            <a href="#" className="hover:text-indigo-400 transition-colors font-bold uppercase tracking-widest text-[10px]">Tagasiside</a>
          </div>
          <p className="font-bold text-[10px] uppercase tracking-widest">&copy; {new Date().getFullYear()} &bull; Nutikas sisu kohandamine</p>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
};

export default App;
