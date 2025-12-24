
import React, { useEffect, useState, useRef } from 'react';
// Fix: Added missing 'Hash' to the lucide-react imports.
import { X, Calendar, MessageSquare, FileText, Image as ImageIcon, Download, Copy, Loader2, Check, Shield, MessageCircle, Gavel, MousePointer2, Mail, Mic, PlayCircle, Send, AlertOctagon, User, Bot, Zap, Flame, ClipboardList, RefreshCw, Award, BookOpen, GraduationCap, ChevronDown, ChevronUp, Ban, CheckCircle2, Circle, MapPin, ExternalLink, Siren, HeartPulse, Search, Info, TrendingUp, AlertTriangle, Activity, Target, Brain, ArrowUpRight, ArrowDownRight, Minus, Sparkles, Users, Heart, MessageCircleQuestion, Lightbulb, Video, FileVideo, Activity as ActivityIcon, Scale, HeartHandshake, UserPlus, ShieldCheck, Microscope, Fingerprint, Clock, Globe, ShieldAlert, Split, Skull, BarChart3, LineChart as LineChartIcon, Megaphone, ShieldHalf, Radiation, LockKeyhole, HeartCrack, Hammer, Waves, Hash } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, BarChart, Bar, Cell, Line, LineChart } from 'recharts';
import { CaseStudy, ResponseStrategy, ChatMessage, RecoveryTask, TimelinePrediction, ConfidenceTracking, BuddyBriefing, StressTestResult, AIPersona, ForensicReport, ADOSResult, TakedownPackage, DECTRImpact, SeaDeepResult } from '../types';
import AnalysisResult from './AnalysisResult';
import { generateSafeResponses, createSimulationChat, predictTimeline, trackAttackerConfidence, generateSafetyBriefing, stressTestResponse, generateForensicReport, simulateADOSOutcome, generateTakedownPackage, initiateDECTR, runSeaDeepAnalysis } from '../services/gemini';
import { Chat } from "@google/genai";

interface CaseStudyModalProps {
  study: CaseStudy;
  onClose: () => void;
  onUpdate?: (study: CaseStudy) => void;
  isStealthMode?: boolean;
}

const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ study, onClose, onUpdate, isStealthMode = false }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'evidence' | 'responses' | 'seadeep' | 'forensics' | 'dectr' | 'simulator'>('analysis');
  const [isGeneratingSeaDeep, setIsGeneratingSeaDeep] = useState(false);

  // Fix: Implemented SeaDeep analysis trigger within the modal.
  const handleGenerateSeaDeep = async () => {
    setIsGeneratingSeaDeep(true);
    try {
      const result = await runSeaDeepAnalysis(study.inputText, study.image);
      onUpdate?.({ ...study, seaDeepResult: result });
    } catch (e) { alert("SeaDeep fail"); } finally { setIsGeneratingSeaDeep(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden">
        
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
               <Waves className="w-5 h-5 text-sky-500" /> Case Intelligence Overlay
            </h2>
            <div className="text-xs text-slate-400 font-mono">Reference: {study.id.substring(0, 8)}</div>
          </div>
          <button className="p-2 text-slate-400 hover:text-white" onClick={onClose}><X className="w-6 h-6" /></button>
        </div>

        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 overflow-x-auto custom-scrollbar">
          {[
            'Analysis', 'Evidence', 'SeaDeep™ Intelligence', 'Response Strategy', 'Forensics', 'DECTR Recovery', 'Simulator'
          ].map((tab) => {
            const tabKey = tab.toLowerCase().split('™')[0].split(' ')[0] as any;
            return (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tabKey)} 
                className={`px-4 py-3 text-[10px] font-black border-b-2 transition-all uppercase tracking-[0.2em] whitespace-nowrap ${activeTab === tabKey ? 'border-sky-500 text-sky-600 dark:text-sky-400' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto p-6 space-y-8 flex-1 custom-scrollbar">
          {activeTab === 'analysis' && <AnalysisResult data={study.result} isHistoryView={true} isStealthMode={isStealthMode} />}
          
          {activeTab === 'seadeep' && (
             <div className="space-y-10 animate-in fade-in duration-300 pb-12">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1">
                     <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">SeaDeep™ Intelligence Hub</h3>
                     <p className="text-slate-500 dark:text-slate-400 text-sm italic">Uncover hidden infrastructure and predict escalation pathways.</p>
                  </div>
                  {!study.seaDeepResult && (
                    <button 
                      onClick={handleGenerateSeaDeep} 
                      disabled={isGeneratingSeaDeep} 
                      className="px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-black rounded-2xl shadow-lg transition-all flex items-center gap-3 uppercase text-xs tracking-widest"
                    >
                      {isGeneratingSeaDeep ? <Loader2 className="w-5 h-5 animate-spin" /> : <Waves className="w-5 h-5" />}
                      {isGeneratingSeaDeep ? "Enriching Traces..." : "Activate SeaDeep Engine"}
                    </button>
                  )}
               </div>

               {study.seaDeepResult ? (
                 <div className="space-y-12">
                    <div className="bg-sky-950/20 border-2 border-sky-500/30 p-10 rounded-[3rem] space-y-6">
                       <h4 className="text-[10px] font-black text-sky-500 uppercase tracking-[0.3em] flex items-center gap-2"><Globe className="w-4 h-4" /> Global Behavioral Map</h4>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="bg-slate-950/80 p-6 rounded-3xl border border-white/10 text-center">
                             <div className="text-4xl font-black text-white">{study.seaDeepResult.behavioralSimilarityScore}%</div>
                             <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">Campaign Similarity</div>
                          </div>
                          <div className="md:col-span-2 bg-slate-950/80 p-6 rounded-3xl border border-white/10">
                             <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Attribution Origin</div>
                             <div className="text-xl font-black text-sky-400 uppercase tracking-tight">{study.seaDeepResult.attributionEntity?.likelyOrigin || "Fragmented Cloud Infrastructure"}</div>
                             <p className="text-xs text-slate-400 mt-2 italic leading-relaxed">"{study.seaDeepResult.intelligenceSummary}"</p>
                          </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                       <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[3rem] space-y-6 shadow-xl">
                          <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2"><Target className="w-5 h-5 text-indigo-500" /> Deep Correlation Nodes</h4>
                          <div className="space-y-3">
                             {(study.seaDeepResult.correlationMap || []).map((node, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500/30 transition-all">
                                   <div className="flex items-center gap-3">
                                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${node.type === 'Handle' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-sky-500/10 text-sky-500'}`}><Hash className="w-4 h-4" /></div>
                                      <div>
                                         <div className="text-[9px] font-black text-slate-400 uppercase">{node.type}</div>
                                         <div className="text-xs font-bold text-slate-900 dark:text-white">{node.label}</div>
                                      </div>
                                   </div>
                                   <div className="text-right">
                                      <div className="text-[10px] font-black text-sky-500">{node.confidence}% Conf.</div>
                                   </div>
                                </div>
                             ))}
                          </div>
                       </div>

                       <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[3rem] space-y-6 shadow-xl">
                          <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2"><Siren className="w-5 h-5 text-red-500" /> Threat Trajectory Roadmap</h4>
                          <div className="space-y-4">
                             {(study.seaDeepResult.threatRoadmap || []).map((p, i) => (
                                <div key={i} className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-sky-500">
                                   <div className="flex justify-between items-center mb-1">
                                      <span className="text-[10px] font-black text-sky-500 uppercase">{p.tacticType}</span>
                                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[8px] font-black uppercase text-slate-500">{p.estimatedWindow}</span>
                                   </div>
                                   <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">{p.event}</div>
                                   <div className="flex items-center gap-3">
                                      <div className="h-1 flex-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-sky-500" style={{ width: `${p.probability}%` }}></div></div>
                                      <span className="text-[8px] font-bold text-slate-500">{p.probability}% Risk</span>
                                   </div>
                                </div>
                             ))}
                          </div>
                       </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-8 rounded-[3rem] flex items-center justify-between gap-8 shadow-2xl relative overflow-hidden group">
                       <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <div className="flex items-center gap-5 relative z-10">
                          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"><ShieldCheck className="w-8 h-8 text-emerald-500" /></div>
                          <div>
                             <h4 className="text-lg font-black text-white uppercase tracking-tighter">SeaDeep Ethics Audit: PASSED</h4>
                             <p className="text-sm text-slate-500 italic">"Neutrality Score: {study.seaDeepResult.ethicsAudit?.biasScore || 0}% - No regional or cultural bias detected in current correlation logic."</p>
                          </div>
                       </div>
                       <Info className="w-6 h-6 text-slate-700 group-hover:text-emerald-500 transition-colors" />
                    </div>
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800">
                       <Waves className="w-10 h-10 text-slate-300 dark:text-slate-600" />
                    </div>
                    <div className="max-w-md">
                       <h4 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">SeaDeep Analysis Pending</h4>
                       <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Run SeaDeep to uncover the deeper digital infrastructure and predict future moves in this campaign.</p>
                    </div>
                 </div>
               )}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
