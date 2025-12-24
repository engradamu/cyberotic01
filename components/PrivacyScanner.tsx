
import React, { useState } from 'react';
import { Shield, Search, Loader2, AlertTriangle, CheckCircle, Info, Lock, ChevronRight, Eye, RefreshCw, X, Radar as RadarIcon } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { analyzePrivacyRisk } from '../services/gemini';
import { PrivacyScanResult } from '../types';

interface PrivacyScannerProps {
  onClose: () => void;
  isStealthMode?: boolean;
}

const PrivacyScanner: React.FC<PrivacyScannerProps> = ({ onClose, isStealthMode = false }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PrivacyScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzePrivacyRisk(input);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze privacy risk. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getExposureColor = (score: number) => {
    if (score >= 70) return 'text-red-500';
    if (score >= 40) return 'text-orange-500';
    return 'text-emerald-500';
  };

  const stealthClass = isStealthMode ? "blur-md hover:blur-none transition-all duration-300" : "";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <Shield className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Privacy Risk Auditor</h2>
              <p className="text-xs text-slate-400">Assess digital vulnerabilities</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {!result && !isLoading ? (
            <div className="max-w-2xl mx-auto space-y-8 py-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-800 border border-slate-700 mb-2">
                  <Lock className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Identify Your Leverage Points</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Paste your social media bio or public profile text below to identify how it could be weaponized for extortion.</p>
              </div>

              <form onSubmit={handleScan} className="space-y-4">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste profile details here..."
                  className="w-full h-48 p-5 bg-slate-950 border border-slate-800 rounded-2xl text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all resize-none font-mono text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold rounded-2xl shadow-lg transition-all"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Initiate Privacy Audit"}
                </button>
              </form>
            </div>
          ) : isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center py-20 space-y-6">
              <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Auditing Exposure Vectors...</p>
            </div>
          ) : result && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                 <div className="bg-slate-950 p-6 rounded-[2rem] border border-slate-800 h-80 shadow-2xl">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                       <RadarIcon className="w-3.5 h-3.5" /> Exposure Mapping
                    </h4>
                    <ResponsiveContainer width="100%" height="100%">
                       <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.radarData || []}>
                          <PolarGrid stroke="#1e293b" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
                          <Radar name="Exposure" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} animationDuration={2000} />
                       </RadarChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="space-y-6">
                    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Audit Conclusion</span>
                       <p className="text-slate-200 text-lg leading-relaxed italic">"{result.summary}"</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                          <div className={`text-4xl font-black ${getExposureColor(result.overallExposure)}`}>{result.overallExposure}%</div>
                          <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">Total Exposure</div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Critical Vulnerabilities</h3>
                <div className="grid grid-cols-1 gap-4">
                  {result.leveragePoints.map((point, idx) => (
                    <div key={idx} className="bg-slate-800/30 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className={`w-5 h-5 ${point.leveragePotential === 'High' ? 'text-red-500' : 'text-orange-500'}`} />
                          <h4 className="font-bold text-white text-lg">{point.infoType}</h4>
                        </div>
                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${point.leveragePotential === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'}`}>
                           {point.leveragePotential} LEVERAGE
                        </span>
                      </div>
                      <p className={`text-slate-300 text-sm mb-4 leading-relaxed ${stealthClass}`}>{point.explanation}</p>
                      <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5 flex items-center gap-3">
                         <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                         <span className="text-xs text-emerald-100 font-medium">Mitigation: {point.mitigation}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center pb-10"><button onClick={() => setResult(null)} className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center gap-2"><RefreshCw className="w-4 h-4" /> Start New Audit</button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrivacyScanner;
