
import React, { useState, useRef, useEffect } from 'react';
import { Shield, Sparkles, Loader2, Search, AlertTriangle, CheckCircle, Info, Lock, ChevronRight, Eye, RefreshCw, X, Microscope, Fingerprint, Brain, Target, Zap, LayoutGrid, Image as ImageIcon, Crosshair, Award, TrendingUp, HelpCircle, Terminal, EyeOff, Layers, MousePointer2, Wand2, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { generateEducationalFake } from '../services/gemini';
import { DeepfakeTrainingResult, DeepfakeArtifact } from '../types';

interface DeepfakeSimulatorProps {
  onClose: () => void;
  isStealthMode?: boolean;
  isEmbedded?: boolean;
}

const SCENARIOS = [
  { id: 'profile', label: 'Synthetic Persona', description: 'AI face synthesis for profile fraud.', icon: Brain, prompt: "A ultra-realistic headshot of a middle-aged businessman, but with subtle AI artifacts like inconsistent ears and mismatched reflections in pupils." },
  { id: 'video_still', label: 'Video Frame Capture', description: 'Temporal and edge distortions.', icon: Zap, prompt: "A blurry frame from a video call showing a person's face slightly detaching from the jawline during movement." },
  { id: 'document', label: 'Fabricated ID', description: 'Text warped by neural generation.', icon: Fingerprint, prompt: "A close-up of a digital ID card where the text is perfectly sharp but the person's photo has AI-mushed hair and non-euclidean shadows." },
  { id: 'environment', label: 'Artificial Scene', description: 'Shadows that defy physics.', icon: LayoutGrid, prompt: "A realistic selfie in a room where the light hits the face from the left but the wall shadow is on the left too." }
];

const DeepfakeSimulator: React.FC<DeepfakeSimulatorProps> = ({ onClose, isStealthMode = false, isEmbedded = false }) => {
  const [labMode, setLabMode] = useState<'training' | 'sandbox'>('training');
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [trainingData, setTrainingData] = useState<DeepfakeTrainingResult | null>(null);
  const [showArtifacts, setShowArtifacts] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<DeepfakeArtifact | null>(null);
  const [foundArtifacts, setFoundArtifacts] = useState<string[]>([]);
  const [isQuizMode, setIsQuizMode] = useState(false);

  const handleGenerate = async (scenarioId: string | 'custom') => {
    const scenario = SCENARIOS.find(s => s.id === scenarioId);
    const prompt = scenarioId === 'custom' ? customPrompt : (scenario?.prompt || scenarioId);
    
    if (scenarioId === 'custom' && !customPrompt.trim()) return;

    setActiveScenario(scenarioId);
    setIsLoading(true);
    setShowArtifacts(false);
    setSelectedArtifact(null);
    setFoundArtifacts([]);
    
    try {
      const data = await generateEducationalFake(prompt);
      setTrainingData(data);
    } catch (err) {
      alert("Failed to synthesize training sample.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleArtifactClick = (art: DeepfakeArtifact) => {
    if (isQuizMode && !foundArtifacts.includes(art.id)) {
      setFoundArtifacts(prev => [...prev, art.id]);
    }
    setSelectedArtifact(art);
  };

  const startQuiz = () => {
    setIsQuizMode(true);
    setShowArtifacts(true);
    setFoundArtifacts([]);
    setSelectedArtifact(null);
  };

  const allFound = trainingData?.artifacts && foundArtifacts.length === trainingData.artifacts.length;

  return (
    <div className={`${isEmbedded ? 'h-full' : 'fixed inset-0 z-[70] flex items-center justify-center p-4'}`}>
      {!isEmbedded && <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl" onClick={onClose}></div>}
      
      <div className={`${isEmbedded ? 'h-full w-full' : 'relative w-full max-w-6xl h-[90vh] bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300'}`}>
        
        {!isEmbedded && (
          <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                <Microscope className="w-7 h-7 text-amber-500" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-tighter">Deepfake Training Lab</h2>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Neural Triage Active</span>
                   </div>
                   <div className="h-3 w-px bg-slate-800"></div>
                   <button 
                    onClick={() => setLabMode(labMode === 'training' ? 'sandbox' : 'training')}
                    className="text-[9px] font-black text-amber-500 hover:text-amber-400 uppercase tracking-widest flex items-center gap-1.5 transition-colors"
                   >
                      <Layers className="w-3 h-3" />
                      Switch to {labMode === 'training' ? 'Creation Sandbox' : 'Guided Training'}
                   </button>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
               <X className="w-7 h-7" />
             </button>
          </div>
        )}

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="w-80 border-r border-slate-800 bg-slate-950/20 p-6 hidden lg:flex flex-col gap-6 overflow-y-auto custom-scrollbar">
             <div className="space-y-4">
               <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                 <div className="flex items-center gap-2 mb-1">
                   <GraduationCap className="w-4 h-4 text-emerald-500" />
                   <span className="text-[10px] font-black text-white uppercase tracking-widest">Effectiveness</span>
                 </div>
                 <p className="text-[9px] text-emerald-400 font-bold leading-relaxed uppercase">
                   "Users show 60% better detection skills after 3 creation cycles."
                 </p>
               </div>

               {labMode === 'training' ? (
                 <>
                   <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Guided Tracks</h3>
                   <div className="space-y-3">
                      {SCENARIOS.map((s) => (
                         <button 
                          key={s.id} 
                          onClick={() => handleGenerate(s.id)}
                          disabled={isLoading}
                          className={`w-full p-4 rounded-2xl border-2 text-left transition-all group ${
                            activeScenario === s.id ? 'border-amber-500 bg-amber-500/5' : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                          }`}
                         >
                            <div className="flex items-center gap-3 mb-2">
                               <s.icon className={`w-4 h-4 ${activeScenario === s.id ? 'text-amber-500' : 'text-slate-500'}`} />
                               <span className={`text-[11px] font-black uppercase tracking-tight ${activeScenario === s.id ? 'text-white' : 'text-slate-400'}`}>{s.label}</span>
                            </div>
                            <p className="text-[9px] text-slate-500 leading-relaxed italic">{s.description}</p>
                         </button>
                      ))}
                   </div>
                 </>
               ) : (
                 <>
                   <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Creation Sandbox</h3>
                   <div className="space-y-4">
                      <p className="text-[10px] text-slate-400 leading-relaxed italic">
                        "Understand the process to master the defense. Describe a target scene to generate a training sample with intentional neural artifacts."
                      </p>
                      <div className="space-y-2">
                        <textarea 
                          value={customPrompt}
                          onChange={(e) => setCustomPrompt(e.target.value)}
                          placeholder="e.g. A realistic selfie of a person in a busy street..."
                          className="w-full h-32 bg-slate-900 border border-slate-800 rounded-xl p-3 text-white text-[11px] focus:ring-1 focus:ring-amber-500 outline-none transition-all resize-none"
                        />
                        <button 
                          onClick={() => handleGenerate('custom')}
                          disabled={isLoading || !customPrompt.trim()}
                          className="w-full py-3 bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                        >
                           <Wand2 className="w-4 h-4" />
                           Synthesize Sample
                        </button>
                      </div>
                   </div>
                 </>
               )}
             </div>
             
             <div className="mt-auto p-5 bg-slate-800/30 rounded-2xl border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                   <Target className="w-3.5 h-3.5 text-emerald-500" />
                   <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Calibration Level</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mb-2">
                   <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: '65%' }}></div>
                </div>
                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Tier II: Forensic Analyst</p>
             </div>
          </div>

          {/* Main Workspace */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative flex flex-col">
             {isEmbedded && (
               <div className="absolute top-8 right-8 flex items-center gap-3 z-30">
                  <button 
                    onClick={() => setLabMode(labMode === 'training' ? 'sandbox' : 'training')}
                    className="px-4 py-2 bg-slate-800/80 backdrop-blur border border-slate-700 text-amber-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-700 transition-all"
                  >
                    Switch to {labMode === 'training' ? 'Sandbox' : 'Guided'}
                  </button>
               </div>
             )}

             {!trainingData && !isLoading ? (
               <div className="h-full flex flex-col items-center justify-center max-w-lg mx-auto text-center space-y-6 animate-in fade-in duration-500">
                  <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center">
                     <Wand2 className="w-8 h-8 text-slate-500" />
                  </div>
                  <div className="space-y-3">
                     <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Creation Simulator</h3>
                     <p className="text-slate-400 text-sm leading-relaxed italic">The best way to spot a deepfake is to understand how the AI struggles to build them. Select a track to generate a sample and expose its neural flaws.</p>
                     <div className="flex items-center justify-center gap-4 pt-4">
                        <div className="flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                           <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Learn Artifacts</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                           <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Build Immunity</span>
                        </div>
                     </div>
                  </div>
               </div>
             ) : isLoading ? (
               <div className="h-full flex flex-col items-center justify-center space-y-4">
                  <div className="relative">
                    <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
                    <Sparkles className="w-5 h-5 text-amber-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-white font-black uppercase tracking-[0.2em] text-xs">Synthesizing Educational Sample...</p>
                    <p className="text-slate-500 text-[9px] italic font-mono">Injecting structural inconsistencies for training...</p>
                  </div>
               </div>
             ) : trainingData && (
               <div className="space-y-8 animate-in slide-in-from-right-4 duration-700">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                     
                     {/* Media View */}
                     <div className="space-y-6">
                        <div className="bg-slate-950 rounded-[2.5rem] border-4 border-slate-800 p-6 shadow-2xl relative group overflow-hidden">
                           {showArtifacts && <div className="absolute inset-0 bg-amber-500/5 animate-scan-y pointer-events-none z-10" />}
                           
                           <div className="relative cursor-crosshair">
                              <img 
                                src={trainingData.imageUrl} 
                                className={`w-full rounded-2xl transition-all duration-700 ${showArtifacts && !isQuizMode ? 'brightness-50' : ''}`} 
                                alt="Synthetic Training Sample" 
                              />
                              
                              {showArtifacts && (trainingData.artifacts || []).map((art) => (
                                 <button 
                                  key={art.id} 
                                  onClick={() => handleArtifactClick(art)}
                                  style={{ top: `${art.coordinates.y}%`, left: `${art.coordinates.x}%` }}
                                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center z-20 transition-all ${
                                    foundArtifacts.includes(art.id) || !isQuizMode
                                      ? 'border-amber-400 bg-amber-500/40 scale-110 shadow-lg shadow-amber-500/20' 
                                      : 'border-white/30 bg-white/5 hover:bg-white/20'
                                  }`}
                                 >
                                    <Crosshair className={`w-4 h-4 text-white transition-opacity ${foundArtifacts.includes(art.id) || !isQuizMode ? 'opacity-100' : 'opacity-0'}`} />
                                 </button>
                              ))}
                           </div>
                           
                           <div className="absolute top-8 left-8 flex items-center gap-2">
                             <div className="px-2 py-0.5 bg-red-600 rounded text-[7px] font-black text-white uppercase tracking-widest z-10 border border-white/20">
                                AI Generated Trace
                             </div>
                             {isQuizMode && (
                               <div className="px-2 py-0.5 bg-emerald-600 rounded text-[7px] font-black text-white uppercase tracking-widest z-10 border border-white/20">
                                 Quiz Active: {foundArtifacts.length}/{trainingData.artifacts?.length || 0} Discovered
                               </div>
                             )}
                           </div>
                        </div>
                        
                        <div className="flex flex-wrap justify-center gap-3">
                           {!isQuizMode && !showArtifacts ? (
                              <button 
                                onClick={startQuiz}
                                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg transition-all flex items-center gap-2"
                              >
                                 <Target className="w-4 h-4" /> Start Discovery Quiz
                              </button>
                           ) : null}
                           <button 
                             onClick={() => setShowArtifacts(!showArtifacts)} 
                             className={`px-6 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center gap-2 ${
                               showArtifacts ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                             }`}
                           >
                              {showArtifacts ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              {showArtifacts ? 'Hide Markers' : 'Show Neural Flaws'}
                           </button>
                        </div>
                     </div>

                     {/* Breakdown Panel */}
                     <div className="space-y-6">
                        <div className="bg-slate-800/40 border border-slate-700 rounded-[2rem] p-6 space-y-6">
                           <div className="flex items-center gap-3">
                              <BookOpen className="w-5 h-5 text-amber-500" />
                              <h4 className="text-lg font-black text-white uppercase tracking-tighter">How it was made</h4>
                           </div>
                           
                           <div className="space-y-4">
                              <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
                                 <p className="text-xs text-slate-300 leading-relaxed italic">"{trainingData.expertAnalysis}"</p>
                              </div>
                              
                              <div className="space-y-2">
                                 <h5 className="text-[9px] font-black text-slate-500 uppercase tracking-widest px-1">Detection Checklist</h5>
                                 {(trainingData.detectionTips || []).map((tip, i) => (
                                    <div key={i} className="flex items-start gap-2 text-[10px] text-slate-400">
                                       <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                       <span>{tip}</span>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>

                        {selectedArtifact ? (
                           <div className="bg-amber-500/5 border-2 border-amber-500/20 rounded-[2rem] p-6 animate-in slide-in-from-bottom-2 duration-300">
                              <div className="flex items-center justify-between mb-3">
                                 <div className="flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                                    <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{selectedArtifact.type} Artifact</span>
                                 </div>
                                 <span className={`px-2 py-0.5 rounded-[4px] text-[8px] font-black uppercase ${
                                    selectedArtifact.criticality === 'Dead Giveaway' ? 'bg-red-500 text-white' : 'bg-amber-500 text-slate-900'
                                 }`}>{selectedArtifact.criticality}</span>
                              </div>
                              <p className="text-xs text-white font-bold leading-relaxed">{selectedArtifact.description}</p>
                              <div className="mt-3 text-[8px] text-slate-500 font-black uppercase tracking-widest">Typical Generation Error</div>
                           </div>
                        ) : (
                          <div className="bg-slate-950/50 border border-dashed border-slate-800 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center space-y-3 opacity-60">
                             <MousePointer2 className="w-5 h-5 text-slate-600" />
                             <p className="text-[9px] text-slate-600 uppercase font-black tracking-widest">Select a marker on the media to inspect neural traces</p>
                          </div>
                        )}

                        {allFound && isQuizMode && (
                          <div className="bg-emerald-500/10 border-2 border-emerald-500/30 rounded-[2rem] p-6 text-center space-y-3 animate-bounce">
                             <Award className="w-8 h-8 text-emerald-500 mx-auto" />
                             <h4 className="text-emerald-500 font-black uppercase text-sm">Calibration Success</h4>
                             <p className="text-white text-xs font-bold">Forensic eye training complete for this sample. Neural immunity increased.</p>
                          </div>
                        )}
                     </div>
                  </div>
               </div>
             )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepfakeSimulator;
