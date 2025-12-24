import React, { useState, useRef, useEffect, useMemo } from 'react';
import { CaseStudy } from '../types';
import { generatePDFReport, exportToJSON } from '../utils/exportUtils';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell
} from 'recharts';
import { 
  Clock, Search, Settings, Upload, X, Check, Image as ImageIcon, FileText, FileJson, Trash2, History, Share2, Link, Twitter, Linkedin, Mail, Facebook,
  DollarSign, AlertTriangle, EyeOff, Lock, UserX, AlertCircle, Zap, ShieldAlert, ShieldCheck, ShieldQuestion, Shield, Skull, Ghost, 
  Siren, Flame, Flag, Ban, Fingerprint, Megaphone, Radio, Camera, Video, Gift, MapPin, Heart, LayoutGrid, Activity, CalendarDays, TrendingUp
} from 'lucide-react';

interface CaseStudyListProps {
  studies: CaseStudy[];
  onSelect: (study: CaseStudy) => void;
  onClearHistory?: () => void;
  onDelete?: (id: string) => void;
  isStealthMode?: boolean;
}

const ICON_LIBRARY: Record<string, React.ElementType> = {
  DollarSign, AlertTriangle, EyeOff, Lock, UserX, AlertCircle, Zap,
  ShieldAlert, ShieldCheck, ShieldQuestion, Shield, Skull, Ghost, 
  Siren, Flame, Flag, Ban, Fingerprint, Megaphone, Radio,
  Camera, Video, Gift, MapPin, Heart
};

const PATTERN_CATEGORIES: Record<string, { 
  keywords: string[]; 
  label: string; 
  defaultIcon: string; 
  color: string; 
  bg: string; 
  border: string; 
}> = {
  blackmail: { keywords: ['blackmail', 'money', 'pay', 'crypto', 'fund', 'wallet'], label: 'Financial', defaultIcon: 'DollarSign', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', border: 'border-amber-200 dark:border-amber-500/30' },
  threat: { keywords: ['threat', 'kill', 'harm', 'hurt', 'pain', 'dead'], label: 'Physical', defaultIcon: 'AlertTriangle', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30', border: 'border-red-200 dark:border-red-500/30' },
  sexual: { keywords: ['sexual', 'nude', 'expose', 'image', 'video', 'pic', 'porn'], label: 'Sexual', defaultIcon: 'EyeOff', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/30', border: 'border-rose-200 dark:border-rose-500/30' },
  coercion: { keywords: ['coercion', 'force', 'pressure', 'must', 'now'], label: 'Coercion', defaultIcon: 'Zap', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950/30', border: 'border-orange-200 dark:border-orange-500/30' },
  impersonation: { keywords: ['impersonation', 'hack', 'fake', 'pretend', 'police', 'fbi'], label: 'Identity', defaultIcon: 'UserX', color: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-50 dark:bg-cyan-950/30', border: 'border-cyan-200 dark:border-cyan-500/30' },
  shame: { keywords: ['shame', 'emotion', 'fear', 'family', 'friend', 'tell'], label: 'Psychological', defaultIcon: 'Lock', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/30', border: 'border-purple-200 dark:border-purple-500/30' },
  grooming: { keywords: ['grooming', 'secret', 'special', 'gift', 'love', 'trust'], label: 'Grooming', defaultIcon: 'Gift', color: 'text-pink-600 dark:text-pink-400', bg: 'bg-pink-50 dark:bg-pink-950/30', border: 'border-pink-200 dark:border-pink-500/30' },
  doxxing: { keywords: ['address', 'location', 'work', 'school', 'leak', 'dox'], label: 'Privacy', defaultIcon: 'MapPin', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-950/30', border: 'border-indigo-200 dark:border-indigo-500/30' },
  default: { keywords: [], label: 'General', defaultIcon: 'AlertCircle', color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700' }
};

type IconConfig = { type: 'preset'; name: string } | { type: 'custom'; src: string };

const PatternPlaceholder: React.FC<{ patterns: string[], text: string }> = ({ patterns, text }) => {
  const safePatterns = patterns || [];
  const primaryPattern = safePatterns[0]?.toLowerCase() || 'default';
  let gradientFrom = '#cbd5e1'; 
  let gradientTo = '#f1f5f9';  

  if (PATTERN_CATEGORIES.blackmail.keywords.some(k => primaryPattern.includes(k))) gradientFrom = '#fef3c7';
  else if (PATTERN_CATEGORIES.threat.keywords.some(k => primaryPattern.includes(k))) gradientFrom = '#fee2e2';
  else if (PATTERN_CATEGORIES.sexual.keywords.some(k => primaryPattern.includes(k))) gradientFrom = '#ffe4e6';
  else if (PATTERN_CATEGORIES.coercion.keywords.some(k => primaryPattern.includes(k))) gradientFrom = '#ffedd5';
  else if (PATTERN_CATEGORIES.impersonation.keywords.some(k => primaryPattern.includes(k))) gradientFrom = '#cffafe';

  return (
    <div className="w-full h-32 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden transition-all dark:opacity-40" style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
      <div className="relative z-10 flex flex-col items-center">
         <span className="text-4xl opacity-50 mb-1">🛡️</span>
         <span className="text-[10px] uppercase tracking-widest font-black text-slate-400">{safePatterns[0] || 'Triage'}</span>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-xl">
        <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">{label}</p>
        <p className="text-emerald-600 dark:text-emerald-400 font-black text-sm">Risk Score: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const CaseStudyList: React.FC<CaseStudyListProps> = ({ studies, onSelect, onClearHistory, onDelete, isStealthMode = false }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'dashboard'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeShareId, setActiveShareId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [iconConfig, setIconConfig] = useState<Record<string, IconConfig>>(() => {
    const saved = localStorage.getItem('cyberotic_icon_config');
    return saved ? JSON.parse(saved) : {};
  });

  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    const savedHistory = localStorage.getItem('cyberotic_search_history');
    if (savedHistory) setSearchHistory(JSON.parse(savedHistory));
  }, []);

  useEffect(() => {
    localStorage.setItem('cyberotic_icon_config', JSON.stringify(iconConfig));
  }, [iconConfig]);

  const getRiskInfo = (score: number) => {
     if (score >= 80) return { label: 'Critical', color: 'text-red-700 dark:text-red-200 border-red-200 dark:border-red-500/50 bg-red-50 dark:bg-red-500/20 shadow-lg', Icon: ShieldAlert };
     if (score >= 50) return { label: 'High', color: 'text-orange-700 dark:text-orange-200 border-orange-200 dark:border-orange-500/50 bg-orange-50 dark:bg-orange-500/20 shadow-lg', Icon: ShieldAlert };
     if (score >= 20) return { label: 'Medium', color: 'text-yellow-700 dark:text-yellow-200 border-yellow-200 dark:border-yellow-500/50 bg-yellow-50 dark:bg-yellow-500/20 shadow-lg', Icon: ShieldQuestion };
     return { label: 'Low', color: 'text-emerald-700 dark:text-emerald-200 border-emerald-200 dark:border-emerald-500/50 bg-emerald-50 dark:bg-emerald-500/20 shadow-lg', Icon: ShieldCheck };
  };

  const getStyleForPattern = (pattern: string) => {
    const p = pattern.toLowerCase();
    let categoryKey = 'default';
    for (const [key, config] of Object.entries(PATTERN_CATEGORIES)) {
      if (key !== 'default' && config.keywords.some(k => p.includes(k))) { categoryKey = key; break; }
    }
    const categoryData = PATTERN_CATEGORIES[categoryKey];
    const currentConfig = iconConfig[categoryKey] || { type: 'preset', name: categoryData.defaultIcon };
    return { ...categoryData, iconConfig: currentConfig };
  };

  const filteredStudies = studies.filter(study => {
    const term = searchTerm.toLowerCase();
    return study.inputText.toLowerCase().includes(term) || (study.patterns || []).some(p => p.toLowerCase().includes(term));
  });

  const analyticsData = useMemo(() => {
    const sortedStudies = [...filteredStudies].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const timelineData = sortedStudies.map(s => ({
      date: new Date(s.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      risk: s.riskScore
    }));
    const totalRisk = filteredStudies.reduce((sum, s) => sum + s.riskScore, 0);
    return { 
      timelineData, 
      avgRisk: filteredStudies.length ? Math.round(totalRisk / filteredStudies.length) : 0, 
      maxRisk: filteredStudies.length ? Math.max(...filteredStudies.map(s => s.riskScore)) : 0,
      patternData: [] // Simplified for brevity
    };
  }, [filteredStudies]);

  const stealthClass = isStealthMode ? "blur-md group-hover:blur-none transition-all duration-300" : "";

  return (
    <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12 animate-fade-in transition-colors">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Clock className="w-6 h-6 text-slate-400" />
          Case Intelligence
          <span className="text-sm font-normal text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800">
            {filteredStudies.length}
          </span>
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-3">
           <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-1 flex items-center">
             <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium ${viewMode === 'grid' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
               <LayoutGrid className="w-4 h-4" /><span className="hidden lg:inline">Grid</span>
             </button>
             <button onClick={() => setViewMode('dashboard')} className={`p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium ${viewMode === 'dashboard' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-white dark:text-emerald-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
               <Activity className="w-4 h-4" /><span className="hidden lg:inline">Trends</span>
             </button>
           </div>

          <div className="flex items-center gap-2">
            <button onClick={() => generatePDFReport(filteredStudies)} className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all text-sm font-bold uppercase tracking-widest">PDF</button>
            <div className="relative w-full sm:w-48 xl:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Filter..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-200 text-sm rounded-lg pl-9 py-2 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-slate-400" />
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'dashboard' ? (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Incidents</div>
                <div className="text-4xl font-black text-slate-900 dark:text-white">{filteredStudies.length}</div>
             </div>
             <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Peak Risk</div>
                <div className="text-4xl font-black text-red-600 dark:text-red-500">{analyticsData.maxRisk}%</div>
             </div>
             <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg Risk</div>
                <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{analyticsData.avgRisk}%</div>
             </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-64">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.timelineData}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                  <XAxis dataKey="date" hide />
                  <YAxis domain={[0, 100]} hide />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="risk" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in slide-in-from-bottom-2 duration-300">
          {filteredStudies.map((study) => {
            const riskInfo = getRiskInfo(study.riskScore);
            return (
              <div key={study.id} onClick={() => onSelect(study)} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 cursor-pointer hover:border-emerald-500/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group flex flex-col h-full shadow-lg relative">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border flex items-center gap-2 ${riskInfo.color}`}>
                    <riskInfo.Icon className="w-3 h-3" /> {study.riskScore}% {riskInfo.label}
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); onDelete?.(study.id); }} className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
                </div>
                {!study.image ? <PatternPlaceholder patterns={study.patterns} text={study.inputText} /> : (
                  <div className={`w-full h-32 bg-slate-100 dark:bg-slate-950 rounded-lg mb-4 overflow-hidden border border-slate-200 dark:border-slate-800 ${stealthClass}`}>
                    <img src={study.image} alt="Evidence" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                )}
                <p className={`text-slate-600 dark:text-slate-300 text-sm line-clamp-2 mb-4 font-mono break-all flex-grow ${stealthClass}`}>{study.inputText}</p>
                <div className={`flex flex-wrap gap-2 mt-auto ${stealthClass}`}>
                  {(study.patterns || []).slice(0, 2).map((p, i) => {
                    const style = getStyleForPattern(p);
                    /* FIX: Check if iconConfig is a preset before accessing 'name' to avoid TypeScript union property error */
                    const Icon = style.iconConfig.type === 'preset' 
                      ? (ICON_LIBRARY[style.iconConfig.name] || AlertCircle) 
                      : ImageIcon;
                    return (
                      <span key={i} className={`text-[9px] px-2 py-1 rounded-full border flex items-center gap-1.5 font-black uppercase tracking-widest ${style.color} ${style.bg} ${style.border}`}>
                        <Icon className="w-3 h-3" /> {p}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CaseStudyList;