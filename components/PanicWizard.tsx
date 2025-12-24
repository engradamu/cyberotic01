
import React, { useState } from 'react';
import { Siren, ShieldAlert, CheckCircle, ChevronRight, X, AlertOctagon, Heart, Lock, MessageSquare, ShieldCheck } from 'lucide-react';

interface PanicWizardProps {
  onClose: () => void;
  onAnalyzeImmediate: (text: string) => void;
}

const PanicWizard: React.FC<PanicWizardProps> = ({ onClose, onAnalyzeImmediate }) => {
  const [step, setStep] = useState(0);
  const [panicInput, setPanicInput] = useState('');

  const STEPS = [
    {
      title: "Deep Breath",
      icon: Heart,
      color: "text-rose-400",
      content: "You are being targeted by a manipulation pattern. They want you to panic so you make mistakes. Stay calm.",
      actionLabel: "I'm ready"
    },
    {
      title: "The Threat",
      icon: MessageSquare,
      color: "text-emerald-400",
      content: "Describe the threat or paste the message. This stays strictly confidential.",
      input: true,
      actionLabel: "Analyze Patterns"
    },
    {
      title: "Stability Protocol",
      icon: ShieldCheck,
      color: "text-blue-400",
      content: "1. Stop communication.\n2. Do NOT send money.\n3. Take screenshots.\n4. Change passwords.",
      actionLabel: "What's next?"
    },
    {
      title: "Break Isolation",
      icon: Lock,
      color: "text-indigo-400",
      content: "Blackmail relies on shame. Tell ONE trusted person. Once someone knows, the attacker's power is weakened.",
      actionLabel: "Complete Triage"
    }
  ];

  const handleNext = () => {
    if (step === 1 && panicInput) {
      onAnalyzeImmediate(panicInput);
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  const current = STEPS[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-red-950/95 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md bg-slate-900 rounded-[2rem] shadow-2xl border border-red-500/20 p-6 flex flex-col animate-in zoom-in duration-300">
         <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center border border-red-500/20">
                  <Siren className="w-5 h-5 text-red-500 animate-pulse" />
               </div>
               <div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tighter">Emergency Triage</h2>
                  <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest">Stability Protocol</p>
               </div>
            </div>
            <button onClick={onClose} className="p-2 text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
         </div>

         <div className="flex-1 space-y-6 py-2">
            <div className="flex flex-col items-center text-center space-y-4">
               <div className={`w-20 h-20 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center ${current.color}`}>
                  <Icon className="w-10 h-10" />
               </div>
               <div className="space-y-3">
                  <h3 className="text-xl font-black text-white uppercase tracking-tighter">{current.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed whitespace-pre-line">{current.content}</p>
               </div>
            </div>

            {current.input && (
               <textarea 
                  value={panicInput}
                  onChange={(e) => setPanicInput(e.target.value)}
                  placeholder="Paste the threat here..."
                  className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs focus:ring-1 focus:ring-red-500 outline-none transition-all resize-none"
               />
            )}
         </div>

         <div className="mt-8 flex flex-col items-center gap-3">
            <button 
               onClick={handleNext}
               className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-xl transition-all flex items-center justify-center gap-2"
            >
               {current.actionLabel}
               <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
               {STEPS.map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-red-500' : 'bg-slate-800'}`} />
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default PanicWizard;
