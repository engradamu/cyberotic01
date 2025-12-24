
import React, { useState, useEffect } from 'react';
import { Shield, Lock, AlertOctagon, Bot, Eye, EyeOff, LogOut, Globe, Siren, Flag, ShieldCheck, ExternalLink, ShieldAlert, Fingerprint, Sun, Moon, Microscope, Sparkles } from 'lucide-react';
import InputForm from './components/InputForm';
import AnalysisResult from './components/AnalysisResult';
import CaseStudyList from './components/CaseStudyList';
import CaseStudyModal from './components/CaseStudyModal';
import PrivacyScanner from './components/PrivacyScanner';
import ForensicLab from './components/ForensicLab';
import ChatBot from './components/ChatBot';
import PanicWizard from './components/PanicWizard';
import AgencyRegistry from './components/AgencyRegistry';
import GlobalIncidentTracker from './components/GlobalIncidentTracker';
import DeepfakeSimulator from './components/DeepfakeSimulator';
import { analyzeContent } from './services/gemini';
import { AnalysisState, CaseStudy } from './types';

function App() {
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    data: null,
  });

  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [isStealthMode, setIsStealthMode] = useState(false);
  const [isPrivacyScannerOpen, setIsPrivacyScannerOpen] = useState(false);
  const [isForensicLabOpen, setIsForensicLabOpen] = useState(false);
  const [isPanicWizardOpen, setIsPanicWizardOpen] = useState(false);
  const [isTrainingLabOpen, setIsTrainingLabOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('cyberotic_theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('cyberotic_cases');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hydrated = parsed.map((c: any) => ({ ...c, date: new Date(c.date) }));
        setCaseStudies(hydrated);
      } catch (e) { console.error("Failed to load history", e); }
    }

    const checkKey = async () => {
      try {
        const aistudio = (window as any).aistudio;
        if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
          const selected = await aistudio.hasSelectedApiKey();
          setHasApiKey(selected);
        } else {
          setHasApiKey(true);
        }
      } catch (e) { setHasApiKey(true); }
    };
    checkKey();
  }, []);

  useEffect(() => {
    if (caseStudies.length > 0) { localStorage.setItem('cyberotic_cases', JSON.stringify(caseStudies)); }
    else { localStorage.removeItem('cyberotic_cases'); }
  }, [caseStudies]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cyberotic_theme', theme);
  }, [theme]);

  const handleAnalyze = async (text: string, imageDataUri?: string, audioDataUri?: string, videoDataUri?: string) => {
    setAnalysis({ isLoading: true, error: null, data: null });
    try {
      const result = await analyzeContent(text, imageDataUri, audioDataUri, videoDataUri);
      setAnalysis({ isLoading: false, error: null, data: result });
      const newCaseStudy: CaseStudy = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        date: new Date(),
        inputText: text || (videoDataUri ? "Video Clip" : (audioDataUri ? "Audio Recording" : (imageDataUri ? "Screenshot" : "Evidence"))),
        image: imageDataUri,
        audio: audioDataUri,
        video: videoDataUri,
        riskScore: result.riskScore,
        patterns: result.patternsDetected || [],
        result: result
      };
      setCaseStudies(prev => [newCaseStudy, ...prev]);
    } catch (error) { 
      const errorMsg = error instanceof Error ? error.message : "Analysis engine error.";
      if (errorMsg.includes("Requested entity was not found.")) {
        setHasApiKey(false);
      }
      setAnalysis({ isLoading: false, error: errorMsg, data: null }); 
    }
  };

  const handleReset = () => { setAnalysis({ isLoading: false, error: null, data: null }); };
  const handleQuickExit = () => { window.location.replace('https://www.google.com'); };

  const handleOpenKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.openSelectKey === 'function') {
      await aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 max-w-md w-full text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
            <ShieldAlert className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Paid API Key Required</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            To enable advanced analysis, forensics, and data visualization, you must select an API key from a paid Google Cloud project.
          </p>
          <div className="pt-2">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 font-bold uppercase tracking-widest block mb-6 transition-colors">
              Billing Documentation
            </a>
            <button onClick={handleOpenKey} className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-lg transition-all transform hover:scale-[1.02]">
              Select API Key
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans relative selection:bg-emerald-500/30">
      
      <button onClick={() => setIsPanicWizardOpen(true)} className="fixed top-24 right-6 z-40 p-4 bg-red-600 hover:bg-red-500 text-white rounded-full shadow-2xl shadow-red-600/40 animate-bounce flex items-center justify-center" title="Emergency Panic Mode">
        <Siren className="w-6 h-6" />
      </button>

      <header className="bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={handleReset}>
            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg text-emerald-600 dark:text-emerald-500 border border-slate-200 dark:border-slate-700">
              <Bot className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-mono uppercase">Cyber<span className="text-emerald-600 dark:text-emerald-500">otic</span></h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => setIsTrainingLabOpen(true)} className="p-2 hidden xl:flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-500 dark:hover:text-amber-300 bg-amber-500/5 border border-amber-500/20 rounded-lg transition-all">
              <Microscope className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">Training Lab</span>
            </button>
            <button onClick={() => setIsForensicLabOpen(true)} className="p-2 hidden lg:flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 bg-emerald-500/5 border border-emerald-500/20 rounded-lg transition-all">
              <Fingerprint className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">Forensic Lab</span>
            </button>
            <button onClick={() => setIsPrivacyScannerOpen(true)} className="p-2 hidden md:flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 bg-indigo-500/5 border border-indigo-500/20 rounded-lg transition-all">
              <ShieldAlert className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">Privacy Auditor</span>
            </button>
            
            <div className="flex items-center gap-1 sm:gap-2 bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-lg border border-slate-300 dark:border-slate-700">
               <button onClick={toggleTheme} className="p-2 rounded-md transition-all text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white" title="Toggle Theme">
                 {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
               </button>
               <button onClick={() => setIsStealthMode(!isStealthMode)} className={`p-2 rounded-md transition-all ${isStealthMode ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-lg' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'}`}>
                 {isStealthMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
               </button>
               <button onClick={handleQuickExit} className="p-2 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-all">
                 <LogOut className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {!analysis.data && (
          <div className="text-center mb-12 max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">
              Neutralize Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-indigo-600 dark:from-emerald-400 dark:to-indigo-400">Extortion</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed italic">Privacy-focused triage for coercion patterns, deepfakes, and manipulation.</p>
            <div className="pt-4 flex items-center justify-center gap-4">
               <div className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest">New: Deepfake Detection Skill Training Integrated</span>
               </div>
            </div>
          </div>
        )}

        {analysis.error && (
          <div className="max-w-3xl mx-auto mb-8 bg-red-100 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl p-4 flex items-center gap-3 text-red-700 dark:text-red-400">
            <AlertOctagon className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-bold">{analysis.error}</p>
          </div>
        )}

        <div className="transition-all duration-300">
          {analysis.data ? (
            <AnalysisResult data={analysis.data} onReset={handleReset} isStealthMode={isStealthMode} />
          ) : (
            <InputForm onAnalyze={handleAnalyze} isLoading={analysis.isLoading} isStealthMode={isStealthMode} />
          )}
        </div>

        {!analysis.data && <GlobalIncidentTracker />}
        <CaseStudyList studies={caseStudies} onSelect={(s) => setSelectedStudy(s)} onClearHistory={() => setCaseStudies([])} onDelete={(id) => setCaseStudies(prev => prev.filter(s => s.id !== id))} isStealthMode={isStealthMode} />
        <AgencyRegistry />
      </main>

      {selectedStudy && <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} onUpdate={(s) => setCaseStudies(prev => prev.map(old => old.id === s.id ? s : old))} isStealthMode={isStealthMode} />}
      {isPrivacyScannerOpen && <PrivacyScanner onClose={() => setIsPrivacyScannerOpen(false)} isStealthMode={isStealthMode} />}
      {isForensicLabOpen && <ForensicLab onClose={() => setIsForensicLabOpen(false)} isStealthMode={isStealthMode} />}
      {isPanicWizardOpen && <PanicWizard onClose={() => setIsPanicWizardOpen(false)} onAnalyzeImmediate={(t) => handleAnalyze(t)} />}
      {isTrainingLabOpen && <DeepfakeSimulator onClose={() => setIsTrainingLabOpen(false)} isStealthMode={isStealthMode} />}

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 text-center text-slate-500 dark:text-slate-600 text-[10px] font-bold uppercase tracking-widest">
        © {new Date().getFullYear()} Cyberotic Security Utility
      </footer>
      <ChatBot isStealthMode={isStealthMode} />
    </div>
  );
}

export default App;
