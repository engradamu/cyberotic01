
import React from 'react';
import { AnalysisResponse, RiskLevel } from '../types';
import { ShieldAlert, ShieldCheck, ShieldQuestion, AlertTriangle, Info, Lock, Globe, ExternalLink, User, Search, Clock, Link as LinkIcon, Image as ImageIcon, Eye, FileWarning, Sparkles, Scale, TrendingUp, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import TruthEngine from './TruthEngine';

interface AnalysisResultProps {
  data: AnalysisResponse;
  onReset?: () => void;
  isHistoryView?: boolean;
  isStealthMode?: boolean;
}

const getRiskLevel = (score: number): RiskLevel => {
  if (score >= 80) return RiskLevel.CRITICAL;
  if (score >= 50) return RiskLevel.HIGH;
  if (score >= 20) return RiskLevel.MEDIUM;
  return RiskLevel.LOW;
};

const getRiskColor = (level: RiskLevel): string => {
  switch (level) {
    case RiskLevel.CRITICAL: return '#ef4444'; // red-500
    case RiskLevel.HIGH: return '#f97316'; // orange-500
    case RiskLevel.MEDIUM: return '#eab308'; // yellow-500
    case RiskLevel.LOW: return '#10b981'; // emerald-500
    default: return '#94a3b8';
  }
};

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data, onReset, isHistoryView = false, isStealthMode = false }) => {
  const riskScore = data.riskScore || 0;
  const riskLevel = getRiskLevel(riskScore);
  const riskColor = getRiskColor(riskLevel);

  const riskPieData = [
    { name: 'Risk', value: riskScore },
    { name: 'Safe', value: 100 - riskScore },
  ];

  const stealthClass = isStealthMode ? "blur-md hover:blur-none transition-all duration-300" : "";

  return (
    <div className="w-full space-y-8 animate-fade-in pb-10">
      
      {/* Endurance Timeline (New Feature) */}
      {data.enduranceData && data.enduranceData.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl relative overflow-hidden transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Victim Advantage</h2>
            <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
          </div>
          
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.enduranceData}>
                <defs>
                  <linearGradient id="colorPersistence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLeverage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '10px', fontSize: '9px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="attackerPersistence" 
                  stroke="#ef4444" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorPersistence)" 
                  name="Attacker"
                />
                <Area 
                  type="monotone" 
                  dataKey="victimLeverage" 
                  stroke="#10b981" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorLeverage)" 
                  name="Safety"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Attacker Fatigue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Safety Gain</span>
            </div>
          </div>
        </div>
      )}

      {/* Truth Engine Section */}
      {data.truthEngine && (
         <div className="space-y-3">
            <div className="flex items-center gap-3 px-2">
               <Scale className="w-5 h-5 text-indigo-500" />
               <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Truth Audit</h2>
               <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
            </div>
            <TruthEngine data={data.truthEngine} userThreatText={data.explanation || ""} isStealthMode={isStealthMode} />
         </div>
      )}

      {/* Header Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 transition-colors">
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
             {riskLevel === RiskLevel.CRITICAL || riskLevel === RiskLevel.HIGH ? (
                <ShieldAlert className="w-7 h-7" style={{ color: riskColor }} />
             ) : riskLevel === RiskLevel.MEDIUM ? (
                <ShieldQuestion className="w-7 h-7" style={{ color: riskColor }} />
             ) : (
                <ShieldCheck className="w-7 h-7" style={{ color: riskColor }} />
             )}
             <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analysis Overview</h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Patterns and probability assessment.
          </p>
          <div className={`flex flex-wrap gap-1.5 mt-3 ${stealthClass}`}>
            {(data.patternsDetected || []).map((pattern, idx) => (
              <span key={idx} className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                {pattern}
              </span>
            ))}
          </div>
        </div>

        {/* Circular Gauge */}
        <div className="w-32 h-32 relative flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={riskPieData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                stroke="none"
              >
                <Cell key="cell-risk" fill={riskColor} />
                <Cell key="cell-safe" fill="rgba(148, 163, 184, 0.1)" />
                <Label
                  value={`${riskScore}%`}
                  position="center"
                  fill={riskColor}
                  style={{ fontSize: '18px', fontWeight: 'bold' }}
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Explanation Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors">
           <div className="flex items-center gap-2 mb-3">
             <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
             <h3 className="text-base font-bold text-slate-900 dark:text-white">Assessment</h3>
           </div>
           <p className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line ${stealthClass}`}>
             {data.explanation || "No explanation provided."}
           </p>
        </div>

        {data.senderProfile && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors">
             <div className="flex items-center gap-2 mb-3">
               <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
               <h3 className="text-base font-bold text-slate-900 dark:text-white">Behavior Profile</h3>
             </div>
             <div className={`space-y-3 ${stealthClass}`}>
               <div>
                  <h4 className="text-[9px] text-slate-500 uppercase tracking-widest font-black mb-1">Pattern</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px]">{data.senderProfile.communicationPattern || "Unknown"}</p>
               </div>
               <div>
                  <h4 className="text-[9px] text-slate-500 uppercase tracking-widest font-black mb-1">Psychology</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px]">{data.senderProfile.psychologicalPressure || "Unknown"}</p>
               </div>
             </div>
          </div>
        )}
      </div>

      {/* Metadata Insights Section */}
      {data.metadata && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Forensic Insights</h3>
          </div>
          
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 ${stealthClass}`}>
            {[
              { label: 'Language', icon: Globe, value: data.metadata.languageAnalysis },
              { label: 'Timing', icon: Clock, value: data.metadata.timingAnalysis },
              { label: 'Links', icon: LinkIcon, value: data.metadata.linkAnalysis },
              { label: 'Media', icon: ImageIcon, value: data.metadata.mediaAnalysis }
            ].map((insight, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 mb-1 text-slate-500">
                  <insight.icon className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">{insight.label}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{insight.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations & Safety */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors">
           <div className="flex items-center gap-2 mb-3">
             <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
             <h3 className="text-base font-bold text-slate-900 dark:text-white">Actions</h3>
           </div>
           <ul className={`space-y-2 ${stealthClass}`}>
             {(data.recommendedActions || []).map((action, idx) => (
               <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                 <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5" />
                 {action}
               </li>
             ))}
           </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors">
           <div className="flex items-center gap-2 mb-3">
             <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-500" />
             <h3 className="text-base font-bold text-slate-900 dark:text-white">Safety</h3>
           </div>
           <ul className={`space-y-2 ${stealthClass}`}>
             {(data.safetyAdvice || []).map((advice, idx) => (
               <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                 <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                 {advice}
               </li>
             ))}
           </ul>
        </div>
      </div>
      
      <div className="flex items-start gap-2.5 text-[9px] text-slate-500 bg-slate-100 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
         <FileWarning className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400 dark:text-slate-600" />
         <p>
           Analysis is probabilistic. This is not legal advice. If in immediate danger, contact emergency services.
         </p>
      </div>

      {!isHistoryView && onReset && (
        <div className="flex justify-center pt-2">
           <button 
             onClick={onReset}
             className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest transition-colors"
           >
             Analyze Another Message
           </button>
        </div>
      )}
    </div>
  );
};

export default AnalysisResult;
