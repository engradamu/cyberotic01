import React from 'react';
import { ExternalLink, Gavel, Shield, Globe, Landmark, Flag, HeartHandshake } from 'lucide-react';

const AGENCIES = [
  { name: "FBI IC3", region: "United States", description: "Central hub for reporting cybercrime in the US.", url: "https://www.ic3.gov/", icon: Landmark },
  { name: "NCMEC", region: "Global/US", description: "Take It Down tool helps remove explicit images.", url: "https://takeitdown.ncmec.org/", icon: Shield },
  { name: "NCA (CEOP)", region: "United Kingdom", description: "Report suspicious behavior to the Safety Centre.", url: "https://www.ceop.police.uk/Safety-Centre/", icon: Gavel },
  { name: "Europol EC3", region: "European Union", description: "Coordinates cross-border cyber investigations.", url: "https://www.europol.europa.eu/", icon: Globe },
  { name: "Interpol", region: "International", description: "International police cooperation on cybercrime.", url: "https://www.interpol.int/", icon: Globe }
];

const AgencyRegistry: React.FC = () => {
  return (
    <section className="mt-24 border-t border-slate-200 dark:border-slate-800 pt-16 pb-12 transition-colors">
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Global Triage Network</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm">
          Sextortion is a prosecutable crime. Connect with specialized agencies for evidence recovery and image removal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {AGENCIES.map((agency, idx) => {
          const Icon = agency.icon;
          return (
            <a key={idx} href={agency.url} target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-emerald-500 dark:hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group flex flex-col h-full shadow-sm hover:shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-500">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                  {agency.region}
                </span>
              </div>
              <h3 className="text-slate-900 dark:text-white font-black text-base mb-1 flex items-center justify-between">
                {agency.name}
                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed flex-grow">{agency.description}</p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-[9px] font-black text-emerald-600 dark:text-emerald-500 uppercase tracking-widest">
                Access Support
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-12 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-500/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 transition-colors">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="p-3 bg-red-100 dark:bg-red-500/10 rounded-full">
            <Shield className="w-6 h-6 text-red-600 dark:text-red-500" />
          </div>
          <div>
            <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-tighter text-lg">In Immediate Danger?</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Contact emergency services (911, 999, 112) immediately if you feel physically unsafe.</p>
          </div>
        </div>
        <button onClick={() => window.location.href = 'tel:911'} className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-black rounded-xl uppercase tracking-widest transition-all shadow-lg shadow-red-600/20">
          Emergency Call
        </button>
      </div>
    </section>
  );
};

export default AgencyRegistry;