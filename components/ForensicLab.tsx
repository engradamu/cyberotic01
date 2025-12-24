
import React, { useState, useRef, useEffect } from 'react';
import { Shield, Search, Loader2, AlertTriangle, CheckCircle, Info, Lock, ChevronRight, Eye, RefreshCw, X, Camera, Mic, Fingerprint, FileSearch, Sparkles, Brain, Zap, Video, FileVideo, ShieldCheck, Radiation, LockKeyhole, Megaphone, Heart, Hammer, Users, Copy, Download, Share2, Siren, Activity, Bot, GraduationCap, Building2, Radio, FileText, Gavel, Network, Target, Globe, Scan, Link, Hash, UserCircle, MessageSquareOff, Mail, Server, ShieldPlus, Terminal, Microscope, LayoutGrid, ImageIcon, Crosshair, Award, TrendingUp, Waves, Wand2 } from 'lucide-react';
import { analyzeContent, initiateDECTR, runAPICEAnalysis, runCARDEAnalysis, runETA2EAnalysis, generateEducationalFake, runSeaDeepAnalysis } from '../services/gemini';
import { AnalysisResponse, DECTRImpact, APICEResult, CARDEResult, ETAEResult, DeepfakeTrainingResult, DeepfakeArtifact, SeaDeepResult } from '../types';
import DeepfakeSimulator from './DeepfakeSimulator';

interface ForensicLabProps {
  onClose: () => void;
  isStealthMode?: boolean;
}

const ForensicLab: React.FC<ForensicLabProps> = ({ onClose, isStealthMode = false }) => {
  const [labMode, setLabMode] = useState<'intake' | 'analysis' | 'results' | 'training'>('intake');
  const [activeStep, setActiveStep] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  
  const [media, setMedia] = useState<{ type: 'image' | 'audio' | 'video' | 'profile' | 'carde' | 'email' | 'seadeep' | 'training', data: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<AnalysisResponse | null>(null);
  const [seadeepReport, setSeadeepReport] = useState<SeaDeepResult | null>(null);
  const [etaeReport, setEtaeReport] = useState<ETAEResult | null>(null);
  
  const seadeepInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const cardeInputRef = useRef<HTMLInputElement>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (type: any, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia({ type, data: reader.result as string });
        setReport(null); setSeadeepReport(null); setEtaeReport(null);
        setLabMode('analysis'); setActiveStep(1); setScanProgress(0);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!media) return;
    setIsAnalyzing(true);
    setScanProgress(0);
    const interval = setInterval(() => setScanProgress(prev => Math.min(prev + (Math.random() * 15), 90)), 400);

    try {
      if (media.type === 'seadeep') {
        const result = await runSeaDeepAnalysis("ENRICHED AUDIT", media.data);
        setSeadeepReport(result);
      } else if (media.type === 'email') {
        const result = await runETA2EAnalysis(media.data, true);
        setEtaeReport(result);
      } else {
        const result = await analyzeContent(`ADVANCED SCAN: ${media.type}`, media.data);
        setReport(result);
      }
      clearInterval(interval); setScanProgress(100); setTimeout(() => {
        setLabMode('results');
        setActiveStep(2);
      }, 500);
    } catch (err) { alert("Analysis failed."); } finally { setIsAnalyzing(false); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-6xl h-[92vh] bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        <div className="p-5 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20">
              <Fingerprint className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-tighter">Forensic Intel Lab</h2>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Multimedia Attribution Engine</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
           {labMode === 'intake' && (
              <div className="h-full flex flex-col items-center justify-center max-w-5xl mx-auto space-y-8">
                 <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">Intelligence Entry</h3>
                    <p className="text-slate-400 text-sm italic max-w-md mx-auto">Select a forensic track to initiate deep-trace correlation.</p>
                 </div>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    {/* Primary Engine */}
                    <button onClick={() => seadeepInputRef.current?.click()} className="lg:col-span-2 group p-8 bg-sky-950/20 border-2 border-dashed border-sky-500/30 rounded-[2.5rem] hover:border-sky-400 hover:bg-sky-900/20 transition-all flex flex-col items-center gap-4 transform hover:scale-[1.01] relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <Waves className="w-10 h-10 text-sky-400 animate-pulse" />
                       <div className="text-center relative z-10">
                         <div className="text-xs font-black text-white uppercase tracking-[0.3em]">SeaDeep™ Master Audit</div>
                         <div className="text-[9px] font-bold text-sky-500 uppercase tracking-widest mt-1">Unified Trace Analysis</div>
                       </div>
                    </button>

                    {/* Deepfake Training Engine */}
                    <button onClick={() => setLabMode('training')} className="lg:col-span-2 group p-8 bg-amber-950/20 border-2 border-dashed border-amber-500/30 rounded-[2.5rem] hover:border-amber-400 hover:bg-amber-900/20 transition-all flex flex-col items-center gap-4 transform hover:scale-[1.01] relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <Wand2 className="w-10 h-10 text-amber-500" />
                       <div className="text-center relative z-10">
                         <div className="text-xs font-black text-white uppercase tracking-[0.3em]">Deepfake Creation Sandbox</div>
                         <div className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mt-1">Educational Synthesis Simulator</div>
                       </div>
                       <div className="absolute bottom-4 right-6 px-3 py-1 bg-amber-500 text-slate-900 text-[8px] font-black uppercase rounded-full">New Training Engine</div>
                    </button>

                    {[
                       { icon: Network, label: 'CARD-E Registry', ref: cardeInputRef, type: 'carde', color: 'text-indigo-400' },
                       { icon: Mail, label: 'Email ETA²E', ref: emailInputRef, type: 'email', color: 'text-emerald-400' },
                       { icon: Target, label: 'APICE Profiler', ref: profileInputRef, type: 'profile', color: 'text-amber-400' },
                       { icon: Camera, label: 'Visual Analysis', ref: imageInputRef, type: 'image', color: 'text-rose-400' }
                    ].map((item) => (
                       <button key={item.type} onClick={() => (item.ref.current as any)?.click()} className="group p-6 bg-slate-950 border border-slate-800 rounded-3xl hover:border-white/20 hover:bg-slate-900/50 transition-all flex flex-col items-center gap-3">
                          <item.icon className={`w-6 h-6 ${item.color} opacity-60 group-hover:opacity-100 transition-all`} />
                          <div className="text-center text-[8px] font-black text-white uppercase tracking-widest">{item.label}</div>
                       </button>
                    ))}
                 </div>

                 <div className="mt-4 flex items-center gap-3 px-6 py-3 bg-slate-800/50 rounded-2xl border border-slate-700">
                    <GraduationCap className="w-5 h-5 text-amber-400" />
                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-relaxed">
                      "Train your eye: 80% users improve detection after 3 Sandbox sessions."
                    </p>
                 </div>

                 <input type="file" ref={seadeepInputRef} onChange={(e) => handleFileUpload('seadeep', e)} className="hidden" />
                 <input type="file" ref={emailInputRef} onChange={(e) => handleFileUpload('email', e)} className="hidden" />
              </div>
           )}

           {labMode === 'training' && (
              <div className="h-full">
                <button onClick={() => setLabMode('intake')} className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
                  <ChevronRight className="w-4 h-4 rotate-180" /> Back to Intake
                </button>
                <DeepfakeSimulator onClose={onClose} isEmbedded={true} isStealthMode={isStealthMode} />
              </div>
           )}

           {labMode === 'analysis' && (
              <div className="h-full flex flex-col items-center justify-center space-y-8">
                 <div className="relative w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-sky-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-t-sky-500 rounded-full animate-spin"></div>
                    <Search className="w-10 h-10 text-sky-400" />
                 </div>
                 <div className="text-center space-y-2">
                    <h4 className="text-xl font-black text-white uppercase tracking-tighter">Correlating Evidence</h4>
                    <p className="text-slate-500 font-mono text-[10px]">Attributing digital signatures to known campaign profiles...</p>
                 </div>
                 <button onClick={runAnalysis} className="px-10 py-4 bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-2xl transition-all">DECRYPT SIGNATURES</button>
              </div>
           )}

           {labMode === 'results' && seadeepReport && (
              <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-700 pb-12">
                 <div className="bg-sky-950/20 border-2 border-sky-500/30 p-8 rounded-[2rem] space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><Waves className="w-24 h-24 text-sky-500" /></div>
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20">
                          <Activity className="w-5 h-5 text-sky-400" />
                       </div>
                       <h3 className="text-xl font-black text-white uppercase tracking-tighter">Campaign Intelligence</h3>
                    </div>
                    <p className="text-base text-slate-200 leading-relaxed font-medium italic">"{seadeepReport.intelligenceSummary}"</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                       {(seadeepReport.correlationMap || []).slice(0,4).map((node, i) => (
                          <div key={i} className="bg-slate-950/50 p-3.5 rounded-xl border border-white/5 space-y-1.5">
                             <div className="text-[8px] font-black text-sky-500 uppercase tracking-widest">{node.type}</div>
                             <div className="text-[10px] font-bold text-white truncate">{node.label}</div>
                             <div className="flex items-center gap-1.5">
                                <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                                   <div className="h-full bg-sky-500" style={{ width: `${node.confidence}%` }}></div>
                                </div>
                                <span className="text-[8px] font-bold text-slate-500">{node.confidence}%</span>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
                 <button onClick={() => setLabMode('intake')} className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl font-black uppercase text-xs tracking-widest transition-all">Return to Analysis Grid</button>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default ForensicLab;
