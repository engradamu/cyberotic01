import React, { useEffect, useState } from 'react';
import { Globe, Users, TrendingUp, AlertCircle, ExternalLink, Loader2, Sparkles } from 'lucide-react';
import { fetchGlobalStats } from '../services/gemini';

/* FIX: Made properties optional to align with potentially incomplete AI-generated data results */
interface StatData {
  dailyEstimate?: any;
  annualGrowth?: any;
  demographic?: any;
  summary?: any;
  groundingLinks?: { title: string; uri: string }[];
}

const GlobalIncidentTracker: React.FC = () => {
  const [stats, setStats] = useState<StatData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchGlobalStats();
        /* FIX: Cast data as StatData to handle inferred return types from the service */
        setStats(data as StatData);
      } catch (e) {
        console.error("Failed to fetch stats", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadStats();
  }, []);

  /**
   * Safely renders a value from the stats object.
   */
  const safeRender = (val: any): React.ReactNode => {
    if (val === null || val === undefined) return null;
    if (typeof val === 'object') {
      return val.description || val.text || val.value || JSON.stringify(val);
    }
    return String(val);
  };

  if (isLoading) {
    return (
      <div className="w-full bg-slate-100 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col items-center justify-center gap-3 animate-pulse">
        <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Retrieving Data...</span>
      </div>
    );
  }

  return (
    <section className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-12 transition-colors">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <Globe className="w-4 h-4 text-emerald-500" />
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Global Incident Monitor</h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs italic">Digital extortion trends summary.</p>
        </div>
        <div className="flex items-center gap-2 px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full">
          <Sparkles className="w-3 h-3 text-emerald-500" />
          <span className="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Search: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Daily Cases</span>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white font-mono tracking-tighter mb-1">
            {safeRender(stats?.dailyEstimate) || "..."}
          </div>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Per 24h cycle</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Growth Vector</span>
          </div>
          <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 font-mono tracking-tighter mb-1">
            {safeRender(stats?.annualGrowth) ? `+${safeRender(stats?.annualGrowth)}` : "..."}
          </div>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Annual Increase</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-emerald-500" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Target</span>
          </div>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono tracking-tighter mb-1 truncate">
            {safeRender(stats?.demographic) || "..."}
          </div>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Primary Demographic</p>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 space-y-2">
          <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Situation Summary</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">
            {safeRender(stats?.summary) || "Retrieving report..."}
          </p>
        </div>
        <div className="w-full lg:w-64 space-y-3">
          <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Sources</h4>
          <div className="flex flex-wrap gap-1.5">
            {(stats?.groundingLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={link.uri} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-[8px] font-black text-slate-500 hover:text-emerald-500 transition-colors uppercase tracking-widest"
              >
                <ExternalLink className="w-2.5 h-2.5" />
                {link.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalIncidentTracker;