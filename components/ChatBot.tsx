
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Bot, Loader2, Minimize2, Sparkles, MapPin, Globe, Image as ImageIcon } from 'lucide-react';
import { createChatSession, generateImage } from '../services/gemini';
import { ChatMessage } from '../types';
import { Chat, GenerateContentResponse } from "@google/genai";

interface ChatBotProps {
  isStealthMode?: boolean;
}

const ChatBot: React.FC<ChatBotProps> = ({ isStealthMode = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hello! I am the Cyberotic Assistant. I can help answer questions about digital safety, sextortion prevention, and what to do if you feel unsafe online. I can also generate visual aids for data analysis. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = createChatSession();
      }
    } catch (e) {
      console.error("Failed to initialize chat session", e);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isGeneratingImage]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Ensure session exists
      if (!chatSessionRef.current) {
         chatSessionRef.current = createChatSession();
      }
      
      const result: GenerateContentResponse = await chatSessionRef.current.sendMessage({ message: userText });
      
      // 1. Handle Tool Calls (Image Generation)
      const functionCalls = result.functionCalls;
      if (functionCalls && functionCalls.length > 0) {
        for (const call of functionCalls) {
          if (call.name === 'generate_image') {
            setIsGeneratingImage(true);
            const prompt = call.args['prompt'] as string;
            
            // Temporary message to show we are working on it
            const processingId = Date.now().toString() + "_processing";
            setMessages(prev => [...prev, {
              id: processingId,
              role: 'model',
              text: `Generative AI is creating an image for: "${prompt}"...`,
              timestamp: new Date()
            }]);

            try {
              const base64Image = await generateImage(prompt);
              
              // Remove processing message and add real image message
              setMessages(prev => prev.filter(m => m.id !== processingId));
              setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'model',
                text: `Here is the generated visualization based on your request: "${prompt}"`,
                image: `data:image/png;base64,${base64Image}`,
                timestamp: new Date()
              }]);

              // Simplified: We don't send back function results in this basic chat implementation 
              // but normally we would return tool result via another sendMessage or contents array.

            } catch (err) {
              console.error("Image gen error", err);
              setMessages(prev => prev.filter(m => m.id !== processingId));
              setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'model',
                text: "I encountered an error while trying to generate the image. Please try again.",
                timestamp: new Date(),
                isError: true
              }]);
            } finally {
              setIsGeneratingImage(false);
            }
          }
        }
      }

      // 2. Handle Text & Grounding Response
      const responseText = result.text;
      const chunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links = chunks.map(c => {
          if (c.web?.uri) return { title: c.web.title || 'Source', uri: c.web.uri, type: 'web' as const };
          if (c.maps?.uri) return { title: c.maps.title || 'Map Location', uri: c.maps.uri, type: 'map' as const };
          return null;
      }).filter((l): l is { title: string; uri: string; type: 'web' | 'map' } => !!l);

      // Only add text message if there is actual text content (and not just a function call)
      if (responseText && !functionCalls?.length) {
         setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: responseText,
          timestamp: new Date(),
          groundingLinks: links.length > 0 ? links : undefined
        }]);
      } else if (responseText && functionCalls?.length) {
         // If there is text alongside function call (rare but possible), add it
         setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: responseText,
          timestamp: new Date()
        }]);
      }

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I'm having trouble connecting to the server right now. Please check your connection and try again.",
        timestamp: new Date(),
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const stealthClass = isStealthMode ? "blur-sm hover:blur-none transition-all duration-300" : "";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Chat Window */}
      <div 
        className={`pointer-events-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right flex flex-col ${
          isOpen ? 'w-[350px] sm:w-[420px] h-[600px] opacity-100 scale-100 mb-4' : 'w-0 h-0 opacity-0 scale-90 mb-0'
        }`}
      >
        {/* Header */}
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
              <Bot className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Cyberotic Assistant</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] text-slate-400">Online &bull; Generative AI</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <Minimize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/50 custom-scrollbar group">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${stealthClass} ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600 text-white rounded-br-none' 
                    : `bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700 ${msg.isError ? 'border-red-500/50 text-red-200 bg-red-950/20' : ''}`
                }`}
              >
                 {msg.text}
                 
                 {/* Image Attachment */}
                 {msg.image && (
                   <div className="mt-3 mb-1 rounded-lg overflow-hidden border border-slate-600/50">
                     <img src={msg.image} alt="Generated Visualization" className="w-full h-auto" />
                   </div>
                 )}

                 {/* Grounding Links */}
                 {msg.groundingLinks && msg.groundingLinks.length > 0 && (
                   <div className="mt-3 pt-2 border-t border-slate-700/50 flex flex-wrap gap-2">
                      {msg.groundingLinks.map((link, idx) => (
                        <a 
                          key={idx} 
                          href={link.uri} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-2 py-1 bg-slate-900 rounded text-xs text-blue-400 hover:text-blue-300 hover:bg-slate-950 transition-colors truncate max-w-full"
                        >
                          {link.type === 'map' ? <MapPin className="w-3 h-3 flex-shrink-0" /> : <Globe className="w-3 h-3 flex-shrink-0" />}
                          <span className="truncate">{link.title}</span>
                        </a>
                      ))}
                   </div>
                 )}

                 <div className={`text-[10px] mt-1 opacity-50 ${msg.role === 'user' ? 'text-emerald-100 text-right' : 'text-slate-400'}`}>
                   {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                 </div>
              </div>
            </div>
          ))}
          
          {(isLoading || isGeneratingImage) && (
            <div className="flex justify-start">
              <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-2">
                {isGeneratingImage ? (
                  <>
                     <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                     <span className="text-xs text-slate-400">Generating visualization...</span>
                  </>
                ) : (
                  <>
                    <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
                    <span className="text-xs text-slate-400">Thinking...</span>
                  </>
                )}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex-shrink-0">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or describe an image to generate..."
              className={`w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all placeholder-slate-500 ${stealthClass}`}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
          <div className="mt-2 text-[10px] text-center text-slate-600 flex items-center justify-center gap-1">
             <Sparkles className="w-3 h-3 text-emerald-500/50" />
             <span>Powered by Gemini 3.0 Pro & Imagen</span>
          </div>
        </form>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto p-4 rounded-full shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center ${
          isOpen ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white' : 'bg-emerald-600 text-white hover:bg-emerald-500'
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default ChatBot;
