
import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Search, Loader2, Mic, Square, Trash2, Info, FileAudio, Video, FileVideo } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (text: string, imageDataUri?: string, audioDataUri?: string, videoDataUri?: string) => void;
  isLoading: boolean;
  isStealthMode?: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onAnalyze, isLoading, isStealthMode = false }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const [videoDataUri, setVideoDataUri] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioFileInputRef = useRef<HTMLInputElement>(null);
  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        alert("Audio file is too large. Please upload a file under 20MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAudioDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 40 * 1024 * 1024) {
        alert("Video file is too large. Please upload a file under 40MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          setAudioDataUri(reader.result as string);
        };
        reader.readAsDataURL(blob);
        chunksRef.current = [];
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = window.setInterval(() => setRecordingTime(prev => prev + 1), 1000);
    } catch (err) {
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const clearAudio = () => {
    setAudioDataUri(null);
    setRecordingTime(0);
    if (audioFileInputRef.current) audioFileInputRef.current.value = '';
  };

  const clearVideo = () => {
    setVideoDataUri(null);
    if (videoFileInputRef.current) videoFileInputRef.current.value = '';
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !image && !audioDataUri && !videoDataUri) return;
    onAnalyze(text, image || undefined, audioDataUri || undefined, videoDataUri || undefined);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-4">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors">
        
        {isStealthMode && (
           <div className="absolute top-2 right-4 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider animate-pulse pointer-events-none z-10">
             Stealth Mode Active
           </div>
        )}

        <label className="block mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
          Evidence Context / Chat Logs
        </label>
        <div className="relative group mb-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the suspicious message, email, or chat log here..."
            className={`
              w-full h-32 p-3.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all resize-none
              ${isStealthMode ? 'blur-md group-hover:blur-none transition-all duration-500' : ''}
            `}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest">
              Screenshot
            </label>
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="h-24 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900 transition-all group"
              >
                <Upload className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                <span className="mt-1 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Upload</span>
              </div>
            ) : (
              <div className="relative h-24 w-full group">
                <img 
                  src={image} 
                  alt="preview" 
                  className={`w-full h-full object-cover rounded-xl border border-slate-200 dark:border-slate-700 ${isStealthMode ? 'blur-lg group-hover:blur-none transition-all duration-500' : ''}`}
                />
                <button type="button" onClick={clearImage} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full shadow-md"><X className="w-3 h-3" /></button>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest">
              Audio / Voice
            </label>
            {!isRecording && !audioDataUri ? (
              <div className="h-24 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 rounded-xl flex flex-col items-center justify-center p-2 gap-1.5">
                <button type="button" onClick={startRecording} className="w-full flex items-center justify-center gap-2 py-1.5 bg-white dark:bg-slate-900 rounded-lg hover:border-red-500/50 border border-slate-200 dark:border-transparent transition-all">
                  <Mic className="w-3 h-3 text-red-600 dark:text-red-500" />
                  <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase">Record</span>
                </button>
                <button type="button" onClick={() => audioFileInputRef.current?.click()} className="w-full flex items-center justify-center gap-2 py-1.5 bg-white dark:bg-slate-900 rounded-lg hover:border-emerald-500/50 border border-slate-200 dark:border-transparent transition-all">
                  <Upload className="w-3 h-3 text-emerald-600 dark:text-emerald-500" />
                  <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase">File</span>
                </button>
              </div>
            ) : isRecording ? (
               <div className="w-full h-24 bg-red-100 dark:bg-red-950/20 border border-red-300 dark:border-red-500/30 rounded-xl flex flex-col items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 font-mono text-xs font-bold mb-1 animate-pulse">{formatTime(recordingTime)}</span>
                  <button type="button" onClick={stopRecording} className="px-2.5 py-1 bg-red-600 text-white rounded-md text-[9px] font-bold">STOP</button>
               </div>
            ) : (
              <div className="w-full h-24 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center p-2 relative">
                 <FileAudio className="w-5 h-5 text-emerald-600 dark:text-emerald-500 mb-1" />
                 <span className="text-[8px] text-slate-500 dark:text-slate-400 truncate w-full text-center">Audio Ready</span>
                 <button type="button" onClick={clearAudio} className="absolute top-1 right-1 text-red-500"><X className="w-3 h-3" /></button>
              </div>
            )}
            <input type="file" ref={audioFileInputRef} onChange={handleAudioFileUpload} accept="audio/*" className="hidden" />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest">
              Video Evidence
            </label>
            {!videoDataUri ? (
              <div 
                onClick={() => videoFileInputRef.current?.click()}
                className="h-24 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-white dark:hover:bg-slate-900 transition-all group"
              >
                <Video className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                <span className="mt-1 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">Upload Video</span>
              </div>
            ) : (
              <div className="w-full h-24 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center p-2 relative overflow-hidden">
                 <div className="absolute inset-0 opacity-10 bg-indigo-600 dark:bg-indigo-500/10"></div>
                 <FileVideo className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mb-1 z-10" />
                 <span className="text-[8px] text-slate-500 dark:text-slate-400 truncate w-full text-center z-10">Video Ready</span>
                 <button type="button" onClick={clearVideo} className="absolute top-1 right-1 text-red-500 z-10"><X className="w-3 h-3" /></button>
              </div>
            )}
            <input type="file" ref={videoFileInputRef} onChange={handleVideoFileUpload} accept="video/*" className="hidden" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={isLoading || (!text && !image && !audioDataUri && !videoDataUri)}
          className={`
            w-full md:w-auto px-10 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest text-white shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]
            ${isLoading || (!text && !image && !audioDataUri && !videoDataUri) ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 shadow-emerald-600/20 dark:shadow-emerald-500/20'}
          `}
        >
          {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Search className="w-4 h-4" /> Analyze Patterns</>}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
