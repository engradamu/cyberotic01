
import React from 'react';
import { TruthEngineData } from '../types';
import { ShieldCheck, ShieldAlert, Zap, AlertTriangle, Scale, Target, Copy, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

interface TruthEngineProps {
  data: TruthEngineData;
  userThreatText: string;
  isStealthMode?: boolean;
}

const TruthEngine: React.FC<TruthEngineProps> = ({ data, userThreatText, isStealthMode = false }) => {
  const stealthClass = isStealthMode ? "blur-md hover:blur-none transition-all duration-300" : "";

  const chartData = [
    { name: 'Bluff', value: data.bluffProbability || 0 },
    { name: 'Base', value: 100 - (data.bluffProbability || 0) },
  ];

  const getBluffColor = (score: number) => {
    if (score >= 80) return '#10b981'; // Emerald - High bluff probability
    if (score >= 40) return '#f59e0b'; // Amber - Medium
    return '#ef4444'; // Red - Low bluff probability (High Actual Risk)
  };

  const bluffColor = getBluffColor(data.bluffProbability || 0);
  const inconsistencies = data.technicalInconsistencies || [];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl relative overflow-hidden transition-colors">
        <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
          <div className="w-full lg:w-1/4 flex flex-col items-center">
            <h3 className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">Bluff Probability</h3>
            <div className="w-44 h-44 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    startAngle={225}
                    endAngle={-45}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1500}
                  >
                    <Cell key="cell-bluff" fill={bluffColor} />
                    <Cell key="cell-base" fill="rgba(148, 163, 184, 0.08)" />
                    <Label
                      value={`${data.bluffProbability || 0}%`}
                      position="center"
                      fill={bluffColor}
                      style={{ fontSize: '28px', fontWeight: '900', letterSpacing: '-0.05em' }}
                    />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex-1 space-y-5">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
               </div>
               <div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter">Integrity Audit</h4>
               </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
               <p className={`text-sm font-bold text-slate-800 dark:text-slate-100 italic leading-relaxed ${stealthClass}`}>
                 "{data.bottomLineConclusion || "Analysis complete."}"
               </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
               <div className="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  {data.verifiableEvidenceFound ? <AlertCircle className="text-red-500 w-4 h-4" /> : <CheckCircle2 className="text-emerald-500 w-4 h-4" />}
                  <span className="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {data.verifiableEvidenceFound ? "Claims Contain Specifics" : "Abstract Claims"}
                  </span>
               </div>
               <div className="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <Scale className="text-indigo-500 w-4 h-4" />
                  <span className="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {inconsistencies.length} Logic Faults
                  </span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {data.scriptMatch && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 p-6 shadow-xl transition-colors">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                   <Target className="w-4 h-4 text-indigo-500" />
                   <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Template Match</h4>
                </div>
                <div className="px-2.5 py-0.5 bg-indigo-500/10 rounded-full text-[9px] font-black text-indigo-500 uppercase tracking-widest">
                   {data.scriptMatch.matchProbability || 0}% Correlation
                </div>
             </div>
             
             <div className="space-y-3">
                <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10">
                   <p className="text-xs text-slate-900 dark:text-slate-100 font-black">{data.scriptMatch.scriptName || "Unknown Script"}</p>
                </div>
                <p className="text-[10px] text-slate-500 italic bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-200 dark:border-slate-800 leading-relaxed font-mono">
                  "{data.scriptMatch.templateSnippet}"
                </p>
             </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 p-6 shadow-xl transition-colors">
             <div className="flex items-center gap-2.5 mb-4">
                <Zap className="w-4 h-4 text-orange-500" />
                <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Common Bluffs</h4>
             </div>
             <div className="space-y-3">
                <div className="grid grid-cols-1 gap-2">
                   {(data.scriptMatch.commonBluffs || []).slice(0, 3).map((bluff, i) => (
                      <div key={i} className="flex items-start gap-2.5 p-2.5 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                         <XCircle className="w-3 h-3 text-red-500 mt-0.5" />
                         <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed italic">"{bluff}"</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TruthEngine;
